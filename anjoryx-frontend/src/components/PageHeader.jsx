/** Top-of-page heading for inner pages. */
export default function PageHeader({ title, description, children }) {
  return (
    <header className="border-b border-line bg-wash pb-14 pt-32 sm:pb-20 sm:pt-44">
      <div className="container-x rise">
        <h1 className="display-lg max-w-4xl">{title}</h1>
        {description && <p className="lead mt-5 max-w-2xl">{description}</p>}
        {children}
      </div>
    </header>
  );
}
