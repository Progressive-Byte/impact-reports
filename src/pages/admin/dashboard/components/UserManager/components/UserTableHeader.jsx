import Checkbox from '../../../common/Checkbox';

// Keep in sync with UserRow and UserSkeletonRow
// cols: checkbox | email/user | department | role | status | last-login | actions
const ROW_GRID = 'grid-cols-[20px_minmax(8rem,2fr)_minmax(5rem,1fr)_8.5rem_5.5rem_minmax(7rem,1fr)_14rem] items-center gap-3 px-6';

const COLS = [
  'Email / User',
  'Department',
  'Role',
  'Status',
  'Last Login',
  'Actions',
];

const UserTableHeader = ({ allSelected, onToggleAll }) => (
  <div className={`hidden xl:grid ${ROW_GRID} py-3 border-b border-gray-100`}>
    <div>
      <Checkbox checked={allSelected} onChange={onToggleAll} />
    </div>
    {COLS.map(label => (
      <span key={label} className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
        {label}
      </span>
    ))}
  </div>
);

export default UserTableHeader;
