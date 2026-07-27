export const tools = [
  {
    number: 1,
    slug: "docx-to-pdf",
    name: "DOCX to PDF",
    description: "Convert a Word (.docx) document into a downloadable PDF.",
    seoTitle: "DOCX to PDF Converter",
    seoDescription:
      "Convert Word DOCX files to PDF online for free. Upload a .docx document and download a clean PDF in seconds — no signup required.",
    howToTitle: "How to convert DOCX to PDF",
    howToSteps: [
      "Choose a .docx Word document from your device.",
      "Upload the file with the converter on this page.",
      "Wait for the conversion to finish.",
      "Download your PDF when it is ready.",
    ],
    faqs: [
      {
        question: "What Word formats are supported?",
        answer:
          "This tool accepts modern Word documents with a .docx extension. Older .doc files are not supported.",
      },
      {
        question: "Is my document stored on your servers?",
        answer:
          "Files are processed to create your PDF and are not kept as a long-term archive. Avoid uploading confidential documents you would not send to any online service.",
      },
    ],
    related: ["pdf-to-image", "image-to-pdf", "image-to-webp"],
  },
  {
    number: 2,
    slug: "image-to-pdf",
    name: "Image to PDF",
    description: "Convert a JPEG or PNG image into a downloadable PDF.",
    seoTitle: "Image to PDF Converter",
    seoDescription:
      "Turn a JPEG or PNG image into a PDF online. Free image to PDF conversion with a simple upload and download — no account needed.",
    howToTitle: "How to convert an image to PDF",
    howToSteps: [
      "Select a JPEG or PNG image from your device.",
      "Upload it using the tool on this page.",
      "Start the conversion when your file is ready.",
      "Download the generated PDF.",
    ],
    faqs: [
      {
        question: "Which image formats work?",
        answer: "JPEG (.jpg, .jpeg) and PNG (.png) images are supported.",
      },
      {
        question: "Will the image quality change?",
        answer:
          "The image is placed into a PDF page. For best results, start with a clear, high-resolution source file.",
      },
    ],
    related: ["pdf-to-image", "image-to-webp", "docx-to-pdf"],
  },
  {
    number: 3,
    slug: "check-ip",
    name: "Check IP address",
    description: "See the public IP address your connection is using right now.",
    seoTitle: "Check My IP Address",
    seoDescription:
      "See your public IP address instantly. A free IP checker that shows the address your internet connection is currently using.",
    howToTitle: "How to check your public IP",
    howToSteps: [
      "Open this page on the device you want to check.",
      "Allow the tool to request your connection details.",
      "Read your current public IP address on screen.",
    ],
    faqs: [
      {
        question: "What is a public IP address?",
        answer:
          "It is the address visible to websites and services on the internet. It may change if you switch networks or reconnect.",
      },
      {
        question: "Does this show my private/local IP?",
        answer:
          "No. This tool reports your public IP as seen from the internet, not your local LAN address (like 192.168.x.x).",
      },
    ],
    related: ["qr-code-maker", "currency-converter", "length-converter"],
  },
  {
    number: 4,
    slug: "video-to-audio",
    name: "Video to audio",
    description: "Extract audio from a video file as MP3 or M4A.",
    seoTitle: "Video to Audio Converter",
    seoDescription:
      "Extract audio from a video file online. Convert video to MP3 or M4A for free — upload, choose a format, and download the sound track.",
    howToTitle: "How to extract audio from a video",
    howToSteps: [
      "Pick a video file from your device.",
      "Choose MP3 or M4A as the output format.",
      "Start the conversion.",
      "Download the extracted audio file.",
    ],
    faqs: [
      {
        question: "Which video formats can I upload?",
        answer:
          "Common video containers work in most cases. If a file fails, try a widely supported format such as MP4.",
      },
      {
        question: "Is video quality preserved in the audio file?",
        answer:
          "Only the audio track is extracted. Picture data is discarded; the result is a sound file in your chosen format.",
      },
    ],
    related: ["image-to-webp", "pdf-to-image", "qr-code-maker"],
  },
  {
    number: 5,
    slug: "qr-code-maker",
    name: "QR code maker",
    description: "Turn any text or link into a downloadable QR code.",
    seoTitle: "QR Code Generator",
    seoDescription:
      "Create a QR code from any text or URL. Free online QR code maker with instant preview and download — no signup.",
    howToTitle: "How to make a QR code",
    howToSteps: [
      "Enter the text or link you want to encode.",
      "Generate the QR code on this page.",
      "Preview the code on screen.",
      "Download the QR image to share or print.",
    ],
    faqs: [
      {
        question: "Can I encode a website URL?",
        answer:
          "Yes. Paste the full link (including https://) so scanners open the correct page.",
      },
      {
        question: "Do QR codes expire?",
        answer:
          "A static QR that encodes text or a URL does not expire by itself. If the destination link changes or goes offline, the code will still point to the old address.",
      },
    ],
    related: ["check-ip", "image-to-webp", "image-to-pdf"],
  },
  {
    number: 6,
    slug: "pdf-to-image",
    name: "PDF to image",
    description: "Convert PDF pages into downloadable PNG or JPEG images.",
    seoTitle: "PDF to Image Converter",
    seoDescription:
      "Convert PDF pages to PNG or JPEG images online. Free PDF to image tool for downloading page previews without installing software.",
    howToTitle: "How to convert a PDF to images",
    howToSteps: [
      "Upload the PDF you want to convert.",
      "Choose PNG or JPEG as the image format.",
      "Run the conversion.",
      "Download the generated image files.",
    ],
    faqs: [
      {
        question: "Can I convert multi-page PDFs?",
        answer:
          "Yes. Pages are rendered so you can save them as individual images depending on the tool output.",
      },
      {
        question: "PNG or JPEG — which should I pick?",
        answer:
          "PNG is better for sharp text and diagrams. JPEG is usually smaller and fine for photo-like pages.",
      },
    ],
    related: ["image-to-pdf", "docx-to-pdf", "image-to-webp"],
  },
  {
    number: 7,
    slug: "image-to-webp",
    name: "Image to WebP",
    description: "Convert a JPEG or PNG image into a smaller WebP file.",
    seoTitle: "Image to WebP Converter",
    seoDescription:
      "Convert JPEG or PNG images to WebP online. Shrink image file size for the web while keeping a downloadable WebP result — free and fast.",
    howToTitle: "How to convert an image to WebP",
    howToSteps: [
      "Select a JPEG or PNG image.",
      "Upload it to the converter.",
      "Start the conversion to WebP.",
      "Download the smaller WebP file.",
    ],
    faqs: [
      {
        question: "Why convert to WebP?",
        answer:
          "WebP often produces smaller files than JPEG or PNG at similar visual quality, which helps pages load faster.",
      },
      {
        question: "Will every browser open WebP?",
        answer:
          "Modern browsers support WebP. Keep a JPEG or PNG fallback if you must support very old clients.",
      },
    ],
    related: ["image-to-pdf", "pdf-to-image", "qr-code-maker"],
  },
  {
    number: 8,
    slug: "length-converter",
    name: "Length converter",
    description: "Convert between meters, feet, miles, and more.",
    seoTitle: "Length Converter",
    seoDescription:
      "Convert length units instantly: meters, feet, inches, miles, kilometers, and more. Free online length converter with live results.",
    howToTitle: "How to convert length units",
    howToSteps: [
      "Enter the value you want to convert.",
      "Choose the unit you are converting from.",
      "Choose the unit you want as the result.",
      "Read the converted length on screen.",
    ],
    faqs: [
      {
        question: "Which length units are included?",
        answer:
          "Common metric and imperial units such as meters, kilometers, feet, inches, and miles are available in the converter.",
      },
      {
        question: "Are the conversions exact?",
        answer:
          "Results use standard conversion factors. Rounding may appear depending on the number of decimal places shown.",
      },
    ],
    related: ["weight-converter", "temperature-converter", "currency-converter"],
  },
  {
    number: 9,
    slug: "weight-converter",
    name: "Weight converter",
    description: "Convert between kilograms, pounds, ounces, and more.",
    seoTitle: "Weight Converter",
    seoDescription:
      "Convert weight and mass units online: kilograms, pounds, ounces, and more. Free weight converter with instant results.",
    howToTitle: "How to convert weight units",
    howToSteps: [
      "Type the weight value to convert.",
      "Select the source unit.",
      "Select the target unit.",
      "Use the converted value shown by the tool.",
    ],
    faqs: [
      {
        question: "Does this convert mass or force?",
        answer:
          "This tool converts everyday mass/weight units (for example kilograms and pounds) for practical use.",
      },
      {
        question: "Can I convert cooking measurements?",
        answer:
          "Use it for unit changes between supported mass units. Volume measures like cups are not part of this weight converter.",
      },
    ],
    related: ["length-converter", "temperature-converter", "currency-converter"],
  },
  {
    number: 10,
    slug: "temperature-converter",
    name: "Temperature converter",
    description: "Convert between Celsius, Fahrenheit, and Kelvin.",
    seoTitle: "Temperature Converter",
    seoDescription:
      "Convert temperatures between Celsius, Fahrenheit, and Kelvin online. Free temperature converter with accurate, instant results.",
    howToTitle: "How to convert temperature",
    howToSteps: [
      "Enter the temperature value.",
      "Pick Celsius, Fahrenheit, or Kelvin as the source.",
      "Pick the unit you want as output.",
      "Read the converted temperature immediately.",
    ],
    faqs: [
      {
        question: "What is the difference between °C and °F?",
        answer:
          "Celsius and Fahrenheit use different zero points and degree sizes. This converter applies the standard formulas between them and Kelvin.",
      },
      {
        question: "When is Kelvin used?",
        answer:
          "Kelvin is common in science. Absolute zero is 0 K, equal to −273.15 °C.",
      },
    ],
    related: ["length-converter", "weight-converter", "currency-converter"],
  },
  {
    number: 11,
    slug: "currency-converter",
    name: "Currency converter",
    description: "Convert between world currencies using live exchange rates.",
    seoTitle: "Currency Converter",
    seoDescription:
      "Convert world currencies with live exchange rates. Free online currency converter for USD, EUR, GBP, and many more.",
    howToTitle: "How to convert currency",
    howToSteps: [
      "Enter the amount you want to convert.",
      "Choose the currency you have.",
      "Choose the currency you want.",
      "Review the converted amount based on the latest available rates.",
    ],
    faqs: [
      {
        question: "Are the rates real-time?",
        answer:
          "Rates are fetched from a live exchange-rate source when you convert. They can differ slightly from bank or card rates.",
      },
      {
        question: "Can I use this for official banking transfers?",
        answer:
          "Use it for estimates. Financial institutions may apply their own mid-market spreads, fees, and settlement rates.",
      },
    ],
    related: ["length-converter", "weight-converter", "temperature-converter"],
  },
];

export function getToolBySlug(slug) {
  return tools.find((tool) => tool.slug === slug);
}

export function getRelatedTools(tool) {
  if (!tool?.related?.length) {
    return [];
  }

  return tool.related
    .map((slug) => getToolBySlug(slug))
    .filter(Boolean);
}
