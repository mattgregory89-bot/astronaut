/*
  CrewTable page:
  - Uses TypeScript state to store crew records.
  - Allows the user to add and remove records from a table.
*/
import { useState } from 'react';
import HeroCard from '../components/HeroCard';

type CrewMember = {
  id: number;
  name: string;
  role: string;
  skill: string;
};

function CrewTable() {
  const [crewMembers, setCrewMembers] = useState<CrewMember[]>([
    { id: 1, name: 'Matthew', role: 'Commander', skill: 'Leadership' },
    { id: 2, name: 'Alex', role: 'Pilot', skill: 'Navigation' },
    { id: 3, name: 'Jordan', role: 'Engineer', skill: 'Repairs' }
  ]);

  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [skill, setSkill] = useState('');

  function addCrewMember(event: React.FormEvent) {
    event.preventDefault();

    if (name.trim() === '' || role.trim() === '' || skill.trim() === '') {
      alert('Please fill in all fields before adding a crew member.');
      return;
    }

    const newCrewMember: CrewMember = {
      id: Date.now(),
      name,
      role,
      skill
    };

    setCrewMembers([...crewMembers, newCrewMember]);
    setName('');
    setRole('');
    setSkill('');
  }

  function removeCrewMember(id: number) {
    setCrewMembers(crewMembers.filter((member) => member.id !== id));
  }

  return (
    <>
      <HeroCard emoji="👨‍🚀" title="Build a Space Crew" subtitle="This table page uses state to add and remove crew member records." />

      <form className="card p-3 shadow-sm mb-4" onSubmit={addCrewMember}>
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">Name</label>
            <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Crew name" />
          </div>
          <div className="col-md-4">
            <label className="form-label">Role</label>
            <input className="form-control" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Mission role" />
          </div>
          <div className="col-md-4">
            <label className="form-label">Skill</label>
            <input className="form-control" value={skill} onChange={(e) => setSkill(e.target.value)} placeholder="Main skill" />
          </div>
        </div>
        <button className="btn btn-primary mt-3" type="submit">Add Crew Member</button>
      </form>

      <div className="table-responsive card shadow-sm p-2">
        <table className="table table-striped table-hover align-middle mb-0">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Skill</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {crewMembers.map((member) => (
              <tr key={member.id}>
                <td>{member.name}</td>
                <td>{member.role}</td>
                <td>{member.skill}</td>
                <td>
                  <button className="btn btn-sm btn-danger" onClick={() => removeCrewMember(member.id)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default CrewTable;
