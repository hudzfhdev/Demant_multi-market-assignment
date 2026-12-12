export default function NotFound() {
  return (
    <div className="grid place-items-center" role="alert" aria-live="polite">
      <div className="p-8 rounded-2xl ring ring-gray-200 shadow flex flex-col items-center gap-5 lg:w-lg">
        <code>404 - Page Not Found</code>
        <p className="tracking-wide text-center">
          Double check the URL, make sure the url contains one of these locales{" "}
          <code>en-MY</code>, <code>ms-MY</code> and <code>zh-MY</code>.
        </p>
      </div>
    </div>
  );
}
