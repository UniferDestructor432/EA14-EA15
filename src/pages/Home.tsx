import { IonButton, IonCard, IonContent, IonInput, IonInputPasswordToggle, IonPage, IonText } from '@ionic/react';
import { useState } from 'react';
import { db } from '../firebaseConfig';
import { setDoc, collection, doc } from 'firebase/firestore';
import { Facebook, Twitter, Mail } from 'lucide-react';
import { createUserWithEmailAndPassword as registroUsuario} from 'firebase/auth';
import { auth } from '../firebaseConfig';

const Home: React.FC = () => {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [interes, setInteres] = useState("");
  const [conPassword, setConPassword] = useState("");
  const [terminos, setTerminos] = useState(false);

  const guardarUsuario = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!terminos) {
      alert("Debes aceptar los términos y condiciones");
      return;
    }

    if (password !== conPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      const userCredential = await registroUsuario(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, "usuarios", user.uid), {
        nombre,
        apellido,
        intereses: interes.split(",").map(i => i.trim()),
        email,
        fechaCreacion: new Date()
      });
      alert("Usuario guardado correctamente");
      setNombre("");
      setApellido("");
      setEmail("");
      setPassword("");
      setInteres("");
      setConPassword("");
      setTerminos(false);
    } catch (error) {
      console.error("Error al guardar el usuario: ", error);
      alert("Error al guardar el usuario:" + error);
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen className="[--background:theme(colors.indigo.500)]">
        <IonCard className='flex flex-col mx-5 mt-8'>
          <IonText className='self-center font-bold tracking-widest mt-9 mb-4 text-gray-800 text-xl'>REGISTRARSE</IonText>

          <form onSubmit={guardarUsuario}>

            {/* Nombre */}
            <IonInput
              className='border-b mx-auto w-[275px] text-xs'
              value={nombre}
              placeholder='Nombre'
              onIonInput={(e) => setNombre(e.detail.value!)}
              required
            />

            {/* Apellidos */}
            <IonInput
              className='border-b mx-auto w-[275px] mt-4 text-xs text-gray-700'
              value={apellido}
              placeholder='Apellidos'
              onIonInput={(e) => setApellido(e.detail.value!)}
              required
            />

            {/* Intereses */}
            <IonInput
              className='border-b mx-auto w-[275px] mt-4 text-xs text-gray-700'
              value={interes}
              placeholder='Intereses (ej. Cine, Musica)'
              onIonInput={(e) => setInteres(e.detail.value!)}
            />

            {/* Email */}
            <IonInput
              className='border-b mx-auto w-[275px] mt-4 text-xs text-gray-700'
              type='email'
              value={email}
              placeholder='Correo electronico'
              onIonInput={(e) => setEmail(e.detail.value!)}
              required
            />

            {/* Contraseña */}
            <IonInput
              className='border-b mx-auto w-[275px] mt-4 text-xs text-gray-700'
              type='password'
              value={password}
              placeholder='Contraseña'
              onIonInput={(e) => setPassword(e.detail.value!)}
              required
            >
              <IonInputPasswordToggle slot="end" />
            </IonInput>

            {/* Confirmar Contraseña */}
            <IonInput
              className='border-b mx-auto w-[275px] mt-4 text-xs text-gray-700'
              type='password'
              value={conPassword}
              placeholder='Confirmar Contraseña'
              onIonInput={(e) => setConPassword(e.detail.value!)}
              required
            >
              <IonInputPasswordToggle slot="end" />
            </IonInput>

            {/* Términos y condiciones */}
            <div className='flex flex-row mx-auto w-[275px] mt-3'>
              <input
                type='checkbox'
                id='terminos'
                checked={terminos}
                onChange={(e) => setTerminos(e.target.checked)}
              />
              <IonText className='ml-2 text-[10px]'>
                He leído y acepto los <span className='text-indigo-500'>términos y condiciones</span>
              </IonText>
            </div>

            {/* Botón submit */}
            <IonButton
              type='submit'
              className='mx-5 mt-3 part-native:bg-indigo-500 font-bold mb-5'
              expand='block'
            >
              Crear Registro
            </IonButton>

          </form>

          {/* Separador */}
          <div className='relative flex items-center mx-4'>
            <hr className='flex-1 border-gray-300' />
            <IonText className='text-center text-[10px] px-2'>SIGN UP WITH</IonText>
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

          {/* Enlace Login */}
          <p className="text-center text-sm text-gray-600 mb-4">
            ¿Ya tienes cuenta?{' '}
            <a href='/login' className="text-blue-600 hover:underline font-semibold">
              Iniciar sesión
            </a>
          </p>

        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Home;