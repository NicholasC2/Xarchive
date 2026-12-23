
import type { Media } from '#/db/schema'

type EditMediaProps = {
  media: Media[]
  onChange: (value: Media[]) => void
  disabled?: boolean
}

export default function EditMedia({
  media,
  onChange,
  disabled = false
}: EditMediaProps) {
  function changeMedia(
    id: Media['id'],
    changes: Partial<Media>
  ) {
    onChange(
      media.map((item) =>
        item.id === id
          ? { ...item, ...changes }
          : item
      )
    )
  }

  function removeMedia(id: Media['id']) {
    onChange(media.filter((item) => item.id !== id))
  }

  return (
    <div className="flex flex-col gap-4">
      <h2> Media</h2>

      {media.map((item) => (
        <div
          key={item.id}
          className="flex flex-col gap-2 p-3"
          style={{
            border: "1px solid var(--line)"
          }}
        >
          <label htmlFor={`media-name-${item.id}`}>
            Name
          </label>

          <input
            id={`media-name-${item.id}`}
            value={item.name}
            disabled={disabled}
            onChange={(e) =>
              changeMedia(item.id, { name: e.target.value })
            }
          />

          <label htmlFor={`media-description-${item.id}`}>
            Description
          </label>

          <textarea
            id={`media-description-${item.id}`}
            value={item.description ?? ''}
            disabled={disabled}
            onChange={(e) =>
              changeMedia(item.id, {
                description: e.target.value,
              })
            }
          />

          <button
            type="button"
            onClick={() => removeMedia(item.id)}
            disabled={disabled}
          >
            Delete
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={() =>
          onChange([
            ...media,
            {
              id: crypto.randomUUID(),
              name: '',
              description: '',
              createdAt: new Date(),
              updatedAt: new Date()
            },
          ])
        }
        disabled={disabled}
      >
        Add Media
      </button>
    </div>
  )
}
