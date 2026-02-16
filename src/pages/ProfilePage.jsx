import { useAuth } from '../context/AuthContext.jsx'

export function ProfilePage() {
  const { user } = useAuth()

  return (
    <section className="page profile-page">
      <header className="page-header">
        <h1>Votre Espace</h1>
        <p>Gérez vos informations personnelles et suivez l'état de vos commandes en cours.</p>
      </header>
      {user ? (
        <>
          <div className="profile-block">
            <h2>Profil</h2>
            <p>
              <strong>Nom :</strong> {user.name || 'Non renseigné'}
            </p>
            <p>
              <strong>Email :</strong> {user.email}
            </p>
          </div>
          <div className="profile-block">
            <h2>Dernières commandes</h2>
            <p>Des commandes récentes pourront être affichées ici plus tard.</p>
          </div>
        </>
      ) : (
        <p>Aucun utilisateur connecté.</p>
      )}
    </section>
  )
}


