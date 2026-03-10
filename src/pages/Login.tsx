import { IonButton, IonCard, IonContent, IonInput, IonInputPasswordToggle, IonPage, IonText } from '@ionic/react';
import { useState } from 'react';
import { auth } from '../firebaseConfig';
import { signInWithEmailAndPassword as loginUsuario } from 'firebase/auth';
import { Facebook, Twitter, Mail } from 'lucide-react';
import { useHistory } from 'react-router';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const history = useHistory();

  const handleLogin = async () => {
    try {
      await loginUsuario(auth, email, password);
      alert("Bienvenido de nuevo");
      history.push('/dashboard');
    } catch (error: any) {
      if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password") {
        console.error("Correo o contraseña incorrectos");
      } else {
        console.error("Error al iniciar sesión: ", error);
      }
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen className="[--background:theme(colors.indigo.500)]">
        <IonCard className='flex flex-col mx-5 mt-[50%]'>
          <IonText className='self-center font-bold tracking-widest mt-9 mb-4 text-gray-800 text-xl'>
            INICIAR SESIÓN
          </IonText>

          <div>
            {/* Email */}
            <IonInput
              className='border-b mx-auto w-[410px] mt-4 text-xs text-gray-700'
              type='email'
              value={email}
              placeholder='Correo'
              onIonInput={(e) => setEmail(e.detail.value!)}
            />

            {/* Contraseña */}
            <IonInput
              className='border-b mx-auto w-[410px] mt-4 text-xs text-gray-700'
              type='password'
              value={password}
              placeholder='Contraseña'
              onIonInput={(e) => setPassword(e.detail.value!)}
            >
              <IonInputPasswordToggle slot="end" />
            </IonInput>

            <IonButton
              onClick={handleLogin}
              className='mx-5 mt-3 part-native:bg-indigo-500 font-bold mb-5'
              expand='block'
            >
              Entrar
            </IonButton>
          </div>

          {/* Enlace Registro */}
          <p className="text-center text-sm text-gray-600 mb-4 text-xs">
            ¿Aún no tienes una cuenta?{' '}
            <a href='/home' className="text-blue-600 hover:underline font-semibold">
              Registrarse
            </a>
          </p>

          {/* Separador */}
          <div className='relative flex items-center mx-4'>
            <hr className='flex-1 border-gray-300' />
            <IonText className='text-center text-[10px] px-2'>OR LOGIN WITH</IonText>
            <hr className='flex-1 border-gray-300' />
          </div>

          {/* Redes Sociales */}
          <div className="flex justify-center gap-4 mb-6 mt-6">
            <button className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition">
              <Facebook size={20} />
            </button>
            <button className="bg-blue-400 hover:bg-blue-500 text-white p-3 rounded-full transition">
              <Twitter size={20} />
            </button>
            <button className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full transition">
              <Mail size={20} />
            </button>
          </div>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Login;