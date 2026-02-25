export const GuestLayout = (props: React.PropsWithChildren) => {
  return (
    <div className="fixed inset-0 flex">
      <div className="flex-1 overflow-hidden"></div>
      <div className="w-full border-l p-6 sm:w-80">{props.children}</div>
    </div>
  );
};
