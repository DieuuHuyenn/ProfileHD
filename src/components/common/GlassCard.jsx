import { assetUrl } from '../../utils/assetUrl';

export default function GlassCard({
  children,
  className = '',
  cute = true,
  style,
  ...rest
}) {
  const classes = ['glass-card', cute ? 'cute-card' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} style={style} {...rest}>
      {cute && (
        <img
          src={assetUrl('img/bow-removebg-preview.png')}
          className="bow-decoration"
          alt="cute bow"
        />
      )}
      {children}
    </div>
  );
}
