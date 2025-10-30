'use client';
import { useEffect, useState } from "react";
import { useFirestore } from "@/firebase";
import { useAuth } from "@/hooks/use-auth";
import { collection, getDocs, query, where } from "firebase/firestore";
import { Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Sample = {
    id: string;
    text: string;
    audioUrl: string;
    speaker: string;
    language: string;
}

const NativeExamplePage = () => {
  const [samples, setSamples] = useState<Sample[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const firestore = useFirestore();
  const { user } = useAuth();

  useEffect(() => {
    const fetchSamples = async () => {
      if (!firestore || !user) return;
      
      setIsLoading(true);
      setError(null);
      
      try {
        const q = query(collection(firestore, "speechExamples"), where("language", "==", "yoruba"));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => doc.data() as Sample);
        setSamples(data);
      } catch (err: any) {
          console.error("Error fetching speech samples:", err);
          setError("Could not load native examples. Please ensure the data has been uploaded and security rules are set correctly.");
      } finally {
          setIsLoading(false);
      }
    };
    fetchSamples();
  }, [firestore, user]);

  return (
    <div className="space-y-8">
       <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">🎙️ Native Yoruba Pronunciations</h1>
            <p className="text-muted-foreground">Listen to authentic audio samples to perfect your accent.</p>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Yoruba Speech Samples</CardTitle>
                <CardDescription>Play the audio to hear how a native speaker pronounces each phrase.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading && (
                    <div className="flex justify-center items-center h-40">
                        <Loader2 className="h-8 w-8 animate-spin text-primary"/>
                    </div>
                )}
                {error && <p className="text-destructive text-center">{error}</p>}
                {!isLoading && !error && samples.length === 0 && (
                    <p className="text-muted-foreground text-center py-8">No samples found. The dataset might not be uploaded yet.</p>
                )}
                {!isLoading && !error && samples.length > 0 && (
                    <div className="space-y-4">
                        {samples.map((sample) => (
                            <div key={sample.id} className="border p-4 my-2 rounded-lg bg-muted/50">
                            <p className="text-lg font-medium">{sample.text}</p>
                            <audio controls src={sample.audioUrl} className="mt-2 w-full" />
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    </div>
  );
};

export default NativeExamplePage;
