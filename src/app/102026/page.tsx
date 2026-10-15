import InvitationCard102026 from "@/components/event102026/InvitationCard102026";
import { defaultVipDelegate, delegates102026, findDelegate } from "@/data/event102026";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Event102026HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const guestQuery = (params.guest || params.slug || params.id) as string | undefined;

  let delegate = delegates102026[0];

  if (guestQuery) {
    const found = findDelegate(guestQuery);
    if (found) {
      delegate = found;
    }
  }

  return <InvitationCard102026 delegate={delegate} />;
}
