export function categorizeEmail(subject, body) {
  const text = (subject + ' ' + body).toLowerCase();

  if (text.includes('meeting') || text.includes('schedule')) return 'Meeting Booked';
  if (text.includes('interested') || text.includes('details')) return 'Interested';
  if (text.includes('not interested') || text.includes('unsubscribe')) return 'Not Interested';
  if (text.includes('out of office')) return 'Out of Office';
  if (text.includes('lottery') || text.includes('win money') || text.includes('click here')) return 'Spam';

  return 'Uncategorized';
}
