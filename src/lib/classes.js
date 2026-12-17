// Execution 2027 is its own class, separate from the June 2026 programme.
// Its exercises live in the same `session_exercises` table as the June ones
// (so submissions, grading and facilitator review keep working unchanged),
// and this session_number is what tells the two apart.
//
// It is defined once here because several screens need to agree on it:
// App (route), Dashboard (home card), SessionExercises (class page) and the
// facilitator Scorecard. Any new screen that reads `session_exercises` should
// import from here too, or it will show this class mixed in with the June one.
export const EXECUTION_2027_SESSION = 10

export const EXECUTION_2027_PATH = '/dashboard/execution-2027'

export function isExecution2027(exercise) {
  return exercise.session_number === EXECUTION_2027_SESSION
}
