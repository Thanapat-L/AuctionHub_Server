import Footer from '../common/Footer.jsx';
import Header from '../common/Header.jsx';

export function SignUp() {
  return (
    <>
      <div className="min-h-screen bg-white">
        <Header />
        <h1>Sign Up</h1>
        <p>Sign up to create an account</p>
      </div>
      <Footer />
    </>
  );
}

export default SignUp;