import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function OAuth2Redirect() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    const fullName = searchParams.get('fullName');

    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('fullName', fullName || '');
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a12] text-white">
      <p>Signing you in...</p>
    </div>
  );
}