import { useCallback, useMemo, useState } from 'react'
import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'
import { FeedbackContext } from '../contexts/FeedbackContext'

export const FeedbackProvider = ({ children }) => {
  const [feedback, setFeedback] = useState({
    open: false,
    message: '',
    severity: 'success',
  })

  const notify = useCallback((message, severity = 'success') => {
    setFeedback({ open: true, message, severity })
  }, [])

  const closeFeedback = useCallback((_event, reason) => {
    if (reason === 'clickaway') return
    setFeedback((current) => ({ ...current, open: false }))
  }, [])

  const value = useMemo(() => ({ notify }), [notify])

  return (
    <FeedbackContext.Provider value={value}>
      {children}
      <Snackbar
        open={feedback.open}
        autoHideDuration={3600}
        onClose={closeFeedback}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={closeFeedback}
          severity={feedback.severity}
          variant="filled"
          sx={{ width: '100%', borderRadius: 1.5, boxShadow: '0 4px 16px rgba(15, 23, 42, 0.12)' }}
        >
          {feedback.message}
        </Alert>
      </Snackbar>
    </FeedbackContext.Provider>
  )
}
