import { services } from "@/lib/data";
import ServiceView from "./ServiceView";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
    return services.map((service) => ({
        id: service.id,
    }));
}

export default async function ServicePage(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const service = services.find((s) => s.id === params.id);

    if (!service) {
        notFound();
    }

    return <ServiceView service={service} />;
}
