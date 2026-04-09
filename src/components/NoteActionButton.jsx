import React from 'react';

function NoteActionButton({ variant, onClick, children, ...rest }) {
  const className = variant === 'archive'
    ? 'note-item__archive-button'
    : 'note-item__delete-button';

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}

export default NoteActionButton;