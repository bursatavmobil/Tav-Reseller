import CardCountAnalytics from "@/app/component/cards/CardCountKunjungan";
import TableKunjungan from "@/app/component/tables/TableKunjungan";

export default function JadwalKunjungan() {
    return (
        <section className="w-full flex flex-col gap-5 items-center justify-center">
            <CardCountAnalytics />
            <TableKunjungan />
        </section>
    )
}