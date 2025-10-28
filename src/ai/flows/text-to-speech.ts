'use server';
/**
 * @fileOverview An AI agent that converts text to speech using native-sounding voices.
 *
 * - textToSpeech - Converts a given string of text into an audio data URI.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import wav from 'wav';

const TextToSpeechInputSchema = z.object({
  text: z.string().describe('The text to be converted to speech.'),
  language: z.string().describe('The language of the text (e.g., yoruba, igbo, hausa).'),
});
export type TextToSpeechInput = z.infer<typeof TextToSpeechInputSchema>;

const TextToSpeechOutputSchema = z.object({
  media: z.string().describe('The audio data URI of the spoken text.'),
});
export type TextToSpeechOutput = z.infer<typeof TextToSpeechOutputSchema>;

export async function textToSpeech(
  input: TextToSpeechInput
): Promise<TextToSpeechOutput> {
  return textToSpeechFlow(input);
}

// Helper function to convert raw PCM audio data to a WAV format Base64 string.
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const getVoiceForLanguage = (language: string) => {
    switch (language.toLowerCase()) {
        case 'yoruba':
            return { name: 'yo-NG-Standard-A', gender: 'FEMALE' }; // Yoruba, Nigeria
        case 'igbo':
            return { name: 'ig-NG-Standard-A', gender: 'FEMALE' }; // Igbo, Nigeria
        case 'hausa':
            return { name: 'ha-NG-Standard-A', gender: 'FEMALE' }; // Hausa, Nigeria
        default:
            return { name: 'en-US-Standard-C', gender: 'FEMALE' }; // Fallback
    }
}


const textToSpeechFlow = ai.defineFlow(
  {
    name: 'textToSpeechFlow',
    inputSchema: TextToSpeechInputSchema,
    outputSchema: TextToSpeechOutputSchema,
  },
  async ({ text, language }) => {

    const voice = getVoiceForLanguage(language);

    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-preview-tts',
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            customVoiceConfig: {
                name: voice.name,
                gender: voice.gender,
            }
          },
        },
      },
      prompt: text,
    });

    if (!media) {
      throw new Error('No audio media was returned from the TTS model.');
    }

    // The audio data is Base64 encoded inside the data URI.
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    // Convert the raw PCM audio to the WAV format.
    const wavBase64 = await toWav(audioBuffer);

    return {
      media: 'data:audio/wav;base64,' + wavBase64,
    };
  }
);
