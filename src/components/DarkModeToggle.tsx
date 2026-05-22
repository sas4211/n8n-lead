import React, { useEffect, useState } from 'react';

const DarkModeToggle: React.FC = () => {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  useEffect(() => {
    if (enabled) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [enabled]);

  return (
    <button
      className="px-3 py-1 text-sm bg-zinc-200 dark:bg-zinc-800 rounded"
      onClick={() => setEnabled(!enabled)}
    >
      {enabled ? 'Light' : 'Dark'}
    </button>
  );
};

export default DarkModeToggle;
