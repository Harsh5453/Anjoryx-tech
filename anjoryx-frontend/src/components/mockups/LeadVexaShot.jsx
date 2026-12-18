import Window from './Window';
import shot from '../../assets/work/leadvexa-app.webp';

/** A real screenshot of the LeadVexa demo, not an illustration. */
export default function LeadVexaShot({ className = '' }) {
  return (
    <Window title="LeadVexa live demo" className={className}>
      <img
        src={shot}
        alt="LeadVexa demo dashboard with lead totals, a pipeline board and a simulated AI receptionist chat"
        width="1248"
        height="540"
        decoding="async"
        className="app-shot block w-full bg-[#050505]"
      />
    </Window>
  );
}
