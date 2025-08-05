export default function ({ store, redirect }) {
  // Check if user is authenticated
  if (!store.getters['login/isAuthenticated']) {
    return redirect('/login')
  }
}
