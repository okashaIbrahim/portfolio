import { PROFILE } from '../data.js';

const ICONS = {
  LinkedIn: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-.95 1.83-1.95 3.75-1.95 4 0 4.75 2.6 4.75 6V21h-4v-5.200c0-1.240-.02-2.840-1.750-2.840-1.750 0-2.020 1.350-2.020 2.750V21h-4z" />,
  GitHub: <path d="M12 2a10 10 0 0 0-3.160 19.490c.5.090.680-.220.680-.480v-1.700c-2.780.600-3.370-1.340-3.370-1.340-.450-1.160-1.110-1.470-1.110-1.470-.910-.620.070-.610.070-.610 1 .070 1.530 1.030 1.530 1.030.890 1.530 2.340 1.090 2.910.830.090-.650.350-1.090.630-1.340-2.220-.250-4.550-1.110-4.550-4.940 0-1.090.390-1.980 1.030-2.680-.100-.250-.450-1.270.100-2.640 0 0 .840-.270 2.750 1.020a9.500 9.500 0 0 1 5 0c1.910-1.290 2.750-1.020 2.750-1.020.550 1.370.200 2.390.100 2.640.640.700 1.030 1.590 1.030 2.680 0 3.840-2.340 4.690-4.570 4.940.360.310.680.920.680 1.850v2.750c0 .270.180.580.690.480A10 10 0 0 0 12 2z" />,
  Facebook: <path d="M22 12a10 10 0 1 0-11.560 9.880v-6.990H7.900V12h2.540V9.800c0-2.510 1.490-3.890 3.780-3.890 1.090 0 2.240.190 2.240.190v2.460h-1.260c-1.240 0-1.630.770-1.630 1.560V12h2.770l-.440 2.890h-2.330v6.990A10 10 0 0 0 22 12z" />,
  Email: <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.200L4.800 7H4v1l8 5.800L20 8V7h-.8z" />,
};

export default function Socials() {
  const links = [
    ['LinkedIn', PROFILE.linkedin],
    ['GitHub', PROFILE.github],
    ['Facebook', PROFILE.facebook],
    ['Email', PROFILE.email && `mailto:${PROFILE.email}`],
  ].filter(([, href]) => href);

  return (
    <div className="socials">
      {links.map(([name, href]) => (
        <a key={name} href={href} aria-label={name} data-tip={name} target={name === 'Email' ? undefined : '_blank'} rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{ICONS[name]}</svg>
        </a>
      ))}
    </div>
  );
}
