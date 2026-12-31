import os
import fitz


def inspect_pdf(pdf_path: str) -> dict:
    """Safely extract text and layout metadata from a PDF file for ATS readability checks."""
    if not pdf_path or not os.path.isfile(pdf_path) or os.path.getsize(pdf_path) == 0:
        raise ValueError("Uploaded PDF file is empty or unreadable.")

    # Verify PDF header signature before passing to PyMuPDF
    with open(pdf_path, "rb") as f:
        header = f.read(5)
    if header != b"%PDF-":
        raise ValueError("Invalid PDF file format.")

    document = None
    try:
        document = fitz.open(pdf_path)
    except Exception as exc:
        raise ValueError("Corrupted or invalid PDF file.") from exc

    try:
        if document.is_encrypted or document.needs_pass:
            raise ValueError(
                "Encrypted or password-protected PDF files are not supported. Please upload an unlocked PDF."
            )

        page_count = len(document)
        if page_count == 0:
            raise ValueError("Uploaded PDF contains no pages.")

        pages_text = []
        image_count = 0
        text_block_count = 0
        short_fragment_blocks = 0

        for page in document:
            pages_text.append(page.get_text("text") or "")
            image_count += len(page.get_images(full=False))

            blocks = page.get_text("blocks") or []
            for blk in blocks:
                # blk tuple: (x0, y0, x1, y1, text, block_no, block_type); block_type == 0 means text
                if len(blk) >= 7 and blk[6] == 0:
                    blk_text = (blk[4] or "").strip()
                    if blk_text:
                        text_block_count += 1
                        if len(blk_text.split()) <= 3:
                            short_fragment_blocks += 1

        text = "\n".join(pages_text)
        word_count = len(text.split())
        tabular_block_ratio = (
            round(short_fragment_blocks / text_block_count, 2)
            if text_block_count > 0
            else 0.0
        )
        is_likely_scanned = page_count > 0 and word_count < 25 and image_count >= page_count

        return {
            "text": text,
            "metadata": {
                "page_count": page_count,
                "image_count": image_count,
                "text_block_count": text_block_count,
                "tabular_block_ratio": tabular_block_ratio,
                "is_likely_scanned": is_likely_scanned,
            },
        }
    finally:
        if document is not None:
            document.close()


def extract_text_from_pdf(pdf_path: str) -> str:
    return inspect_pdf(pdf_path)["text"]