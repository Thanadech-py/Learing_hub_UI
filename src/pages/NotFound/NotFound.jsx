import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '../../components/Icons/UiIcons.jsx';
import './NotFound.css';

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">404</p>
      <h1 className="not-found__title">Page not found</h1>
      <p className="not-found__text">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="not-found__link">
        <ArrowLeftIcon size={16} />
        <span>Back to Home</span>
      </Link>
    </section>
  );
}
