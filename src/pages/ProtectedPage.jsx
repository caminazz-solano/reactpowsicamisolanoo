import { lazy, Suspense } from 'react'
import { Button } from '../components/SiteLayout.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const AppointmentPage = lazy(() => import('./AppointmentPage.jsx'))
const PetDashboardPage = lazy(() => import('./PetDashboardPage.jsx'))

function AccessStatusPage({ title, message, error, loading = false }) {
  return (
    <section className="section cream page-main">
      <h1>{title}</h1>
      <p role={loading ? 'status' : undefined}>{message}</p>
      {error && <p role="alert">{error}</p>}
      {!loading && <Button href="/" variant="primary">Volver al inicio</Button>}
    </section>
  )
}

export default function ProtectedPage({ path }) {
  const auth = useAuth()
  const isAppointment = path === '/agendar'
  let pageStatus = null

  if (!auth.configured) {
    pageStatus = {
      title: 'Tu espacio POWSI',
      message: 'No se pudo conectar con el servicio de perfiles.',
    }
  } else if (auth.loading || (auth.user && !auth.account && !auth.error)) {
    pageStatus = {
      title: 'Tu espacio POWSI',
      message: 'Preparando tu espacio...',
      loading: true,
    }
  } else if (!auth.user || auth.error) {
    pageStatus = {
      title: 'Tu espacio POWSI',
      message: 'No se pudo preparar tu espacio. Intenta recargar la página.',
      error: auth.error,
    }
  } else if (isAppointment && !auth.account?.ownerAccount) {
    pageStatus = {
      title: 'Agendar cita',
      message: 'Esta sección está disponible para propietarios.',
    }
  } else if (!auth.account?.ownerAccount && !auth.account?.veterinarianAccount) {
    pageStatus = {
      title: 'Tu espacio POWSI',
      message: 'No se pudo preparar el perfil de este espacio.',
    }
  }

  if (pageStatus) return <AccessStatusPage {...pageStatus} />

  const Page = isAppointment ? AppointmentPage : PetDashboardPage
  return (
    <Suspense fallback={<AccessStatusPage title="Cargando página" message="Un momento, estamos preparando esta sección." loading />}>
      <Page key={`${path}${window.location.search}`} />
    </Suspense>
  )
}
