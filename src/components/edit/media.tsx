
import { ImagePurpose, type Media, SongSource } from '#/db/schema'
import { Trash, Upload } from 'lucide-react'
import { DropDown } from '../dropdown'

type EditMediaProps = {
	media: UploadMedia[]
	onChange: (value: UploadMedia[]) => void
	disabled?: boolean
}

export interface UploadMedia {
    file?: File
    media: Media
}

type MediaChanges = {
    [K in Media['type']]: Partial<Omit<Extract<Media, { type: K }>, 'type'>> & {
        type?: never
    }
}[Media['type']]

export type UploadMediaChanges = {
    file?: File
    media?: MediaChanges
}

export default function EditMedia({
	media,
	onChange,
	disabled = false
}: EditMediaProps) {
	function changeMedia(
		id: Media['id'],
		changes: UploadMediaChanges
	) {
		onChange(
			media.map((item) =>
				item.media.id === id
					? {
						...item,
						...changes,
						media: {
							...item.media,
							...changes.media,
						},
					}
					: item
			)
		)
	}

	function addMedia(file: File) {
		const common = {
			id: crypto.randomUUID(),
			description: '',
			createdAt: new Date(),
			updatedAt: new Date(),
			contributor: '',
		}

		let newMedia: Media

		if (file.type.startsWith('audio/')) {
			newMedia = {
				...common,
				source: SongSource.UNKNOWN,
				type: 'song',
			}
		} else if (file.type.startsWith('image/')) {
			newMedia = {
				...common,
				purpose: ImagePurpose.NONE,
				type: 'image',
			}
		} else if (file.type.startsWith('video/')) {
			newMedia = {
				...common,
				type: 'video',
			}
		} else {
			return
		}

		onChange([
			...media,
			{
				media: newMedia,
				file,
			},
		])
	}

	function removeMedia(id: Media['id']) {
		onChange(media.filter((item) => item.media.id !== id))
	}

	return (
		<div className="flex flex-col gap-4">
			<h2 className='flex flex-row items-center gap-2'>
				Media

				<input
					type="file"
					hidden
					id="media_upload"
					accept="image/*,audio/*,video/*"
					disabled={disabled}
					onChange={(e) => {
						const file = e.target.files?.[0]

						if (file) addMedia(file)

						e.target.value = ''
					}}
				/>

				<label
					htmlFor='media_upload'
				>
					<Upload size={16} />
				</label>
			</h2>

			{media.map((item) => (
				<div
					key={item.media.id}
					className="flex flex-col gap-2 p-3 relative"
					style={{
						border: "1px solid var(--line)"
					}}
				>
					<a
						className='absolute right-3 top-3'
						onClick={() => removeMedia(item.media.id)}
					>
						<Trash size={16} />
					</a>

					<label htmlFor={`media-description-${item.media.id}`}>
						Description
					</label>

					<textarea
						id={`media-description-${item.media.id}`}
						value={item.media.description ?? ''}
						disabled={disabled}
						onChange={(e) =>
							changeMedia(item.media.id, {
								media: {
									description: e.target.value,
								}
							})
						}
					/>

					<label className='flex flex-col'>File</label>

					<div className='input gap-2 flex flex-col'>
						{item.file ? (
								<>
									<span>{item.file.name}</span>
									{item.file.type.startsWith('image/')
										? (
											<img
												src={URL.createObjectURL(item.file)}
												className="w-full max-h-64 object-contain"
											/>
										)
										: item.file.type.startsWith('audio/')
											? (
												<audio
													src={URL.createObjectURL(item.file)}
													controls
													className="w-full"
												/>
											)
											: item.file.type.startsWith('video/')
												? (
													<video
														src={URL.createObjectURL(item.file)}
														controls
														className="w-full max-h-64"
													/>
												)
												: null}
								</>
							)
							: (
								<>
									<span>{item.media.id}</span>
								</>
							)
						}
					</div>

					{"source" in item.media && <>
						<label htmlFor={`media-source-${item.media.id}`}>
							Source
						</label>
						
						<DropDown 
							items={Object.values(SongSource)} 
							value={String(item.media.source)} 
							setValue={(v) => changeMedia(item.media.id, {
								media: {
									// @ts-ignore
									source: v
								}
							})}
						/>
					</>}
				</div>
			))}
		</div>
	)
}
