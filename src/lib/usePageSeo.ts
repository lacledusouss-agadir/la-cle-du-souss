import { useEffect } from "react";

export function usePageSeo(title: string, description?: string) {
  useEffect(() => {
    // Title
    document.title = title;

    // Meta description
    if (description) {
      let tag = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;

      if (!tag) {
        tag = document.createElement("meta");
        tag.name = "description";
        document.head.appendChild(tag);
      }

      tag.content = description;
    }
  }, [title, description]);
}
