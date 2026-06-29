import { Link } from 'react-router-dom';

export function IPSILogo() {
  return (
    <Link to='/'>
      <img
        src={new URL('/images/logo.jpg', import.meta.url).href}
        alt='NOVA IPSI Logo'
        className='object-cover md:object-contain lg:object-cover h-20 w-40 min-w-40 lg:w-48 lg:min-w-48'
        width={192}
        height={80}
      />
    </Link>
  );
}
