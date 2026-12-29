// components/road/Horizon.tsx: the road seen from the driver's seat, with the test centres
// painted down it. The tall letters are the ones used on real roads: flat on the ground they
// look stretched, from a car they read normally.
const CENTRES = [
  { lead: "The old", name: "Churchtown" },
  { name: "Tallaght" },
  { name: "Dún Laoghaire" },
];

export default function Horizon() {
  return (
    <div className="r-horizon">
      <div className="r-horizon__road">
        <ul className="r-horizon__names" role="list" aria-label="Test centres where Conor was a tester">
          {CENTRES.map((c) => (
            <li key={c.name}>{c.lead && <small>{c.lead} </small>}{c.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
