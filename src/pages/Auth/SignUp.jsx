import React from "react";
import AuthForm from "../../components/AuthForm";

const SignUp = ({ mode }) => {
  const handleGoogleSignIn = () => {
    window.location.href = "/api/auth/google";
  };

  const handleSubmit = async (formData) => {
    try {
      //   const endpoint = mode === 'signup' ? '/api/auth/signup' : '/api/auth/signin';
      //   const response = await axios.post(endpoint, formData);
      //   console.log(`${mode} successful:`, response.data);
      console.log("Form Data:", formData);
      // Redirect or update state
    } catch (error) {
      console.error(`${mode} failed:`, error);
    }
  };
  return (
    <div>
      <AuthForm
        mode={mode}
        onGoogleSignIn={handleGoogleSignIn}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default SignUp;
