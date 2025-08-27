import React, { useState } from 'react';

type Job = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Btth() {
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: 1,
      title: 'Học reactjs hook',
      completed: false
    },
    {
      id: 2,
      title: 'Học C++',
      completed: true
    },
    {
      id: 3,
      title: 'Học python',
      completed: false
    }
  ]);

  const [newJob, setNewJob] = useState('');

  const handleAddJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.trim()) return;

    const isExist = jobs.some(job => job.title.toLowerCase() === newJob.toLowerCase());
    if (isExist) {
      alert('Công việc đã tồn tại!');
      return;
    }

    const newJobObj: Job = {
      id: jobs.length > 0 ? jobs[jobs.length - 1].id + 1 : 1,
      title: newJob,
      completed: false
    };

    setJobs([...jobs, newJobObj]);
    setNewJob('');
  };

  const handleDeleteJob = (id: number) => {
    if (jobs.filter(job => job.id !== id)) {
      alert('Ban có chắc muốn xóa công việc này không?');
    }
    setJobs(jobs.filter(job => job.id !== id));
  };

  return (
    <section className="vh-100 gradient-custom">
      <div className="container py-5 h-100">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col col-xl-10">
            <div className="card">
              <div className="card-body p-5">
                <h3 style={{ textAlign: 'center', marginBottom: 40 }}>Quản lý công việc</h3>

                {/* Form thêm */}
                <form className="d-flex justify-content-center align-items-center mb-4" onSubmit={handleAddJob}>
                  <div className="form-outline flex-fill">
                    <input type="text" id="form2" className="form-control" value={newJob} onChange={e => setNewJob(e.target.value)} />
                    <label className="form-label" htmlFor="form2">
                      Thêm công việc
                    </label>
                  </div>
                  <button type="submit" className="btn btn-info ms-2">
                    Thêm
                  </button>
                </form>

                {/* Danh sách công việc */}
                <ul className="list-group mb-0">
                  {jobs.map(item => (
                    <li key={item.id} className="list-group-item d-flex align-items-center border-0 mb-2 rounded justify-content-between" style={{ backgroundColor: '#f4f6f7' }}>
                      <div>
                        <input className="form-check-input me-2" checked={item.completed} type="checkbox" readOnly />
                        {item.completed ? <s>{item.title}</s> : <span>{item.title}</span>}
                      </div>
                      <div>
                        <a href="#!" className="text-danger" title="Xóa công việc" onClick={() => handleDeleteJob(item.id)}>
                          <i className="fas fa-trash-alt" />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
                {/* End danh sách */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
