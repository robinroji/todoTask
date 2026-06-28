
import { Routes, Route } from 'react-router-dom';

import Todo from './Components/Todo';
import Login from './Components/Login';
import Register from './Components/Register';

function App() {
  return (
    <Routes>
      <Route path="/todo" element={<Todo />} />
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Register />} />
    </Routes>
  );
}

export default App;