// src/firebase/errors.ts

export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete' | 'write';
  requestResourceData?: any;
};

/**
 * A custom error class to represent Firestore security rule permission errors
 * with rich, structured context for easier debugging.
 */
export class FirestorePermissionError extends Error {
  public readonly context: SecurityRuleContext;

  constructor(context: SecurityRuleContext) {
    const message = `FirestoreError: Missing or insufficient permissions: The following request was denied by Firestore Security Rules:\n${JSON.stringify(
      {
        context: {
          operation: context.operation,
          path: context.path,
          requestData: context.requestResourceData,
        },
      },
      null,
      2
    )}`;
    
    super(message);
    this.name = 'FirestorePermissionError';
    this.context = context;

    // This is to ensure the prototype chain is correctly set for extending built-in classes.
    Object.setPrototypeOf(this, FirestorePermissionError.prototype);
  }
}
