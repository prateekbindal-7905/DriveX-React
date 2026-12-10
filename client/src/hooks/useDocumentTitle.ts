// src/hooks/useDocumentTitle.ts
// Custom Hook: useDocumentTitle
// Purpose: Reusable hook to update the browser tab title when a component mounts or title changes.
// How it works:
// 1. It takes the desired 'title' string as an argument.
// 2. useEffect runs whenever 'title' changes because [title] is in the dependency array.

import { useEffect } from 'react';

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    // Update the browser document title
    document.title = title;
  }, [title]); // Dependency array: Re-runs only when the 'title' parameter changes
}
