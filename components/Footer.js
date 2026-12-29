const Footer = () => {
  return (
    <footer className="bg-slate-950/90 border-t border-amber-500/20 text-slate-400 px-4 py-2.5 text-center">
      <p className="text-xs font-medium text-slate-300">
        © {new Date().getFullYear()}{" "}
        <span className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text text-transparent font-bold">
          Get Me a Chai
        </span>
        ... a website for chai lovers :)
      </p>

      <p className="max-w-4xl mx-auto mt-1 text-[11px] leading-tight text-slate-500">
        Disclaimer: Personal portfolio &amp; educational project for demonstration only (Razorpay Test Mode). Do not enter real banking or sensitive credentials.
      </p>
    </footer>
  );
};

export default Footer;
