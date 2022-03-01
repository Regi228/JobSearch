import AuthService from '../../services/auth';

export default function Dashboard() {
  
  AuthService.protectedRoute();
  return (
    <div>Dashboard</div>
  )
}
