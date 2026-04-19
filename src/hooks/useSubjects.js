import { useStudy } from '../context/StudyContext'

export function useSubjects() {
  const { subjects, addSubject, deleteSubject, topics } = useStudy()

  // function is to get topics which belongs to a particular subject
  function getTopicsForSubject(subjectId) {
    return topics.filter(t => t.subjectId === subjectId)
  }

  return { subjects, addSubject, deleteSubject, getTopicsForSubject }
}