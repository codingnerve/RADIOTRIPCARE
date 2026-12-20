import { handleEnquiry } from "@/server/controllers/enquiry.controller";

export async function POST(request: Request) {
  return handleEnquiry(request);
}
