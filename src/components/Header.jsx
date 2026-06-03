import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav>
      <Link to="/">📋 Задачи</Link>
      <Link to="/about">ℹ️ О приложении</Link>
    </nav>
  );
}
export default Header;