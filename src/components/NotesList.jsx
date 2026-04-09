import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, searchKeyword, dataTestId = 'notes-list' }) {
  const hasNotes = notes && notes.length > 0;

  const groupedNotes = hasNotes
    ? notes.reduce((groups, note) => {
      const date = new Date(note.createdAt);
      const groupKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }

      groups[groupKey].push(note);

      return groups;
    }, {})
    : {};

  const groupEntries = Object.entries(groupedNotes).sort((firstGroup, secondGroup) => {
    const firstDate = new Date(firstGroup[1][0].createdAt);
    const secondDate = new Date(secondGroup[1][0].createdAt);

    return secondDate - firstDate;
  });

  const formatGroupHeader = (groupKey) => {
    const [year, month] = groupKey.split('-');
    const date = new Date(Number(year), Number(month) - 1, 1);

    return new Intl.DateTimeFormat('id-ID', {
      month: 'long',
      year: 'numeric',
    }).format(date);
  };

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  return (
    <div className="notes-list notes-list--grouped" data-testid={dataTestId}>
      {groupEntries.map(([groupKey, groupNotes]) => (
        <section key={groupKey} className="notes-group" data-testid={`${groupKey}-group`}>
          <div className="notes-group__header">
            <h3 className="notes-group__title">{formatGroupHeader(groupKey)}</h3>
            <span className="notes-group__count" data-testid={`${groupKey}-group-count`}>
              {groupNotes.length} catatan
            </span>
          </div>
          <div className="notes-group__items">
            {groupNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
                searchKeyword={searchKeyword}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default NotesList;
