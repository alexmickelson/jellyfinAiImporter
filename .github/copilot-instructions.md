do not summarize what you have changed after making the change. Keep all responses short.

Only use tailwindcss for styling.

do not add comments explaining the code

explain what you did in a single phrase

inline typescript interfaces on components like this
```tsx
export const MusicBrainzSearchForm = ({
  recording,
  onRecordingChange,
  onSearch,
}: {
  recording: string;
  onRecordingChange: (value: string) => void;
  onSearch: () => void;
}) => {
    ...
}
```