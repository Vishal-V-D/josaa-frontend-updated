import React from 'react';

export const AdmissionsSection = ({ admissions }) => {
  if (!admissions) return null;

  const { eligibility, applicationProcess, entranceExams, scholarships, admissionsStats } = admissions;

  const renderSection = (title, content, fieldName) => {
    if (!content || (Array.isArray(content) && content.length === 0) || (typeof content === 'object' && Object.values(content).every(val => !val))) {
      return (
        <div className="bg-card p-6 rounded-2xl shadow-md flex items-center justify-center text-muted-foreground italic min-h-[120px] border border-border">
  No {fieldName}.
</div>

      );
    }
    return content;
  };

  return (
    <section id="admissions" className="animate-fade-in">
      <h3 className="text-2xl font-semibold text-foreground flex items-center gap-2 lg:mb-8 sm:mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Eligibility & Application Process
      </h3>
      {renderSection(
        'Eligibility & Application Process',
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-card p-6 rounded-2xl shadow-md mb-8 border-t-4 border-primary">
          <div>
            <h4 className="text-xl font-medium mb-2">Eligibility Criteria</h4>
            {eligibility && (eligibility.undergraduate || eligibility.postgraduate) ? (
              <>
                {eligibility.undergraduate && (
                  <p className="text-muted-foreground">
                    <strong>Undergraduate:</strong> {eligibility.undergraduate}
                  </p>
                )}
                {eligibility.postgraduate && (
                  <p className="text-muted-foreground mt-2">
                    <strong>Postgraduate:</strong> {eligibility.postgraduate}
                  </p>
                )}
              </>
            ) : (
              <p className="text-muted-foreground italic">No Eligibility Criteria found.</p>
            )}
          </div>
          <div>
            <h4 className="text-xl font-medium mb-2">Application Process</h4>
            {applicationProcess && applicationProcess.length > 0 ? (
              <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                {applicationProcess.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            ) : (
              <p className="text-muted-foreground italic">No Application Process found.</p>
            )}
          </div>
        </div>,
        'Eligibility & Application Process'
      )}

      <h3 className="text-2xl font-semibold text-foreground flex items-center gap-2 mb-6 mt-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.409 9.333 5 8 5a2 2 0 00-2 2v9m14-9V7a2 2 0 00-2-2c-1.333 0-2.832.409-4 1.253M12 6.253a9.006 9.006 0 014 0m-4 0a9.006 9.006 0 00-4 0" />
        </svg>
        Entrance Exams
      </h3>
      {renderSection(
        'Entrance Exams',
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 border-t-4 border-primary rounded-2xl p-6">
          {renderSection('National Exams', (entranceExams?.national && entranceExams.national.length > 0) ? (
            <div className="bg-card p-6 rounded-2xl shadow-md border border-border" >
              <h4 className="text-xl font-medium mb-2 text-primary">National Exams</h4>
              <ul className="space-y-4">
                {entranceExams.national.map((exam, index) => (
                  <li key={index}>
                    <h5 className="font-semibold text-foreground">{exam.name}</h5>
                    <p className="text-sm text-muted-foreground">{exam.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null, 'National Entrance Exams')}

          {renderSection('State Exams', (entranceExams?.state && entranceExams.state.length > 0) ? (
            <div className="bg-card p-6 rounded-2xl shadow-md border border-border">
              <h4 className="text-xl font-medium mb-2 text-primary">State Exams</h4>
              <ul className="space-y-4">
                {entranceExams.state.map((exam, index) => (
                  <li key={index}>
                    <h5 className="font-semibold text-foreground">{exam.name}</h5>
                    <p className="text-sm text-muted-foreground">{exam.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null, 'State Entrance Exams')}

          {renderSection('University Exams', (entranceExams?.university && entranceExams.university.length > 0) ? (
            <div className="bg-card p-6 rounded-2xl shadow-md border border-border">
              <h4 className="text-xl font-medium mb-2 text-primary">University Exams</h4>
              <ul className="space-y-4">
                {entranceExams.university.map((exam, index) => (
                  <li key={index}>
                    <h5 className="font-semibold text-foreground">{exam.name}</h5>
                    <p className="text-sm text-muted-foreground">{exam.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : null, 'University Entrance Exams')}
        </div>,
        'Entrance Exams'
      )}

      <h3 className="text-2xl font-semibold text-foreground flex items-center gap-2 mb-8 mt-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c1.657 0 3 .895 3 2s-1.343 2-3 2-3-.895-3-2 .895-2 3-2zM4 16h16a2 2 0 002-2V6a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        Scholarships & Financial Aid
      </h3>
      {renderSection(
        'Scholarships & Financial Aid',
        (scholarships && scholarships.length > 0) ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6  border-t-4 border-primary rounded-2xl p-6">
            {scholarships.map((scholarship, index) => (
              <div key={index} className="bg-card p-6 rounded-2xl shadow-md border border-border">
                <h4 className="text-xl font-medium mb-2 text-primary">{scholarship.type}</h4>
                <p className="text-sm text-muted-foreground">{scholarship.description}</p>
              </div>
            ))}
          </div>
        ) : null,
        'Scholarships'
      )}

      <h3 className="text-2xl font-semibold text-foreground flex items-center gap-2 mb-8 mt-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
        </svg>
        Admissions Statistics
      </h3>
      {renderSection(
        'Admissions Statistics',
        (admissionsStats && admissionsStats.length > 0) ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6  border-t-4 border-primary rounded-2xl p-6">
            {admissionsStats.map((stats, index) => (
              <div key={index} className="bg-card p-6 rounded-2xl shadow-md text-center border border-border">
                <p className="text-4xl font-bold text-primary">{stats.accepted}</p>
                <p className="text-lg font-semibold text-foreground mt-2">{stats.year}</p>
                <p className="text-sm text-muted-foreground">Accepted Students</p>
                <p className="text-sm text-muted-foreground mt-1">Acceptance Rate: {stats.acceptanceRate}</p>
              </div>
            ))}
          </div>
        ) : null,
        'Admissions Statistics'
      )}
    </section>
  );
};