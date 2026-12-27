import {
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import UploadAvatar from "@/registry/variations/image-cropper/image-cropper-upload-dialog"

test("the SDK file input opens the crop dialog after a valid selection", async () => {
  const createUrl = vi.fn(() => "blob:avatar-preview")
  const revokeUrl = vi.fn()
  class TestURL extends URL {
    static createObjectURL = createUrl
    static revokeObjectURL = revokeUrl
  }
  vi.stubGlobal("URL", TestURL)
  const user = userEvent.setup()
  const { container, unmount } = render(<UploadAvatar />)

  try {
    const input =
      container.querySelector<HTMLInputElement>('input[type="file"]')!
    const openPicker = vi.spyOn(input, "click")
    await user.click(screen.getByRole("button", { name: "Upload photo" }))
    expect(openPicker).toHaveBeenCalledOnce()

    const text = new File(["notes"], "notes.txt", { type: "text/plain" })
    fireEvent.change(input, { target: { files: [text] } })
    expect(screen.queryByRole("dialog")).toBeNull()

    const photo = new File(["preview"], "profile.png", { type: "image/png" })
    fireEvent.change(input, { target: { files: [photo] } })
    const dialog = await screen.findByRole("dialog", {
      name: "Crop your photo",
    })
    expect(createUrl).toHaveBeenCalledWith(photo)
    await user.click(within(dialog).getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(revokeUrl).toHaveBeenCalledWith("blob:avatar-preview")
    )
  } finally {
    unmount()
    vi.unstubAllGlobals()
  }
})
