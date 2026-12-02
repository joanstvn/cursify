import Container from '@mui/material/Container'
import { pageGutters } from '../constants/layout'

export function PageContainer({ children, sx = {}, ...props }) {
  return (
    <Container
      maxWidth={false}
      disableGutters
      sx={{ width: '100%', px: pageGutters, ...sx }}
      {...props}
    >
      {children}
    </Container>
  )
}

export default PageContainer
