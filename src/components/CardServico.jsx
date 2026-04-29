import 'react';

export default function CardServico({
  icon: Icon,
  title,
  description,
  features,
}) {
  return (
    <div className="card border-0 h-100">
      <div className="card-body text-center">
        {Icon && (
          <div className="icon-box icon-primary mx-auto">
            <Icon size={32} />
          </div>
        )}
        <h5 className="card-title fw-bold mb-3">{title}</h5>
        <p className="card-text text-muted mb-4">{description}</p>

        {features && features.length > 0 && (
          <div className="text-start mb-4">
            <small className="text-muted d-block mb-2">Inclui:</small>
            <ul className="list-unstyled">
              {features.map((feature, index) => (
                <li key={index} className="mb-2">
                  <small className="text-muted">✓ {feature}</small>
                </li>
              ))}
            </ul>
          </div>
        )}

        <button className="btn btn-outline-primary w-100">Conheça Mais</button>
      </div>
    </div>
  );
}
