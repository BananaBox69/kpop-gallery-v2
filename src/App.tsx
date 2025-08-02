import { Basket } from "./components/custom/Basket";
import { Gallery } from "./components/custom/Gallery";
import { Login } from './components/custom/Login';
import { AdminPanel } from './components/custom/AdminPanel'; // 👈 Import AdminPanel
import { useAuth } from './hooks/useAuth';

function App() {
  const { user } = useAuth();

  return (
    <>
      <div className="p-8">
        <h1 className="text-4xl font-bold mb-8">K-Pop Photocard Gallery v2</h1>
        
        {user ? (
          <>
            <AdminPanel />
            <Gallery />
          </>
        ) : (
          <Login />
        )}
      </div>

      <Basket />
    </>
  )
}

export default App