import { render } from "@react-email/components";
import { ReservationCreated } from "../emails";
import { toPng } from "html-to-image";

export async function getEmailPreviewURL() {
  const element = document.createElement("div");
  const emailHTML = await render(
    ReservationCreated(ReservationCreated.PreviewProps)
  );

  element.style.width = "600px";
  element.style.height = "600px";
  element.style.position = "absolute";
  element.innerHTML = emailHTML;

  // console.log('emailHTML', emailHTML);

  const emailPreviewURL = await toPng(element, {
    // width: 600,
    // height: 600,
    backgroundColor: "#ffffff",
    includeQueryParams: true,
    cacheBust: true,
  });

  return emailPreviewURL;
  // return emailHTML;
}
