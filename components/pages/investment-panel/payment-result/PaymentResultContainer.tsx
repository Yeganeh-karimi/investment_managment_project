interface Props {
  children: React.ReactNode;
}

export function PaymentResultContainer({
  children
}: Props){
return (
<section className="mx-auto max-w-md overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
{children}
</section>
)
}