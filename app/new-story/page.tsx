'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Instruction = {
  id: string;
  value: string;
};

const createInstruction = (): Instruction => ({
  id: crypto.randomUUID(),
  value: ''
});

export default function NewStoryPage() {
  const router = useRouter();
  const [instructions, setInstructions] = useState<Instruction[]>([createInstruction()]);
  const [description, setDescription] = useState('');

  const updateInstruction = (id: string, value: string) => {
    setInstructions((items) => items.map((item) => (item.id === id ? { ...item, value } : item)));
  };

  const addInstruction = () => {
    setInstructions((items) => [...items, createInstruction()]);
  };

  const removeInstruction = (id: string) => {
    setInstructions((items) => items.filter((item) => item.id !== id));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const attachments = formData.getAll('attachments');
    const payload = {
      description,
      instructions: instructions.map((item) => item.value).filter(Boolean),
      attachments: attachments.filter((item) => item instanceof File && item.size > 0).map((file) => file.name)
    };

    console.log('Submitting story payload', payload);
    router.push('/');
  };

  return (
    <section className="form-card">
      <div>
        <p className="eyebrow">New Story</p>
        <h2>Craft a fresh user story</h2>
        <p className="subhead">
          Attach relevant context, describe the user goal, and outline the nuances the story should capture.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <div className="field-group">
          <label htmlFor="attachments">Reference files</label>
          <input id="attachments" name="attachments" type="file" multiple />
          <p className="subhead" style={{ fontSize: '0.85rem' }}>
            Attach design mocks, research notes, or any supporting documents.
          </p>
        </div>

        <div className="field-group">
          <label htmlFor="description">Story description</label>
          <textarea
            id="description"
            name="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe the user goal, motivation, and expected outcome."
            required
          />
        </div>

        <div className="field-group">
          <label>Additional instructions</label>
          <div className="instructions-list">
            {instructions.map((instruction, index) => (
              <div key={instruction.id} className="instruction-row">
                <input
                  type="text"
                  name={`instruction-${instruction.id}`}
                  value={instruction.value}
                  placeholder={`Instruction ${index + 1}`}
                  onChange={(event) => updateInstruction(instruction.id, event.target.value)}
                />
                {instructions.length > 1 && (
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => removeInstruction(instruction.id)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}

            <button type="button" className="secondary-button" onClick={addInstruction}>
              Add instruction
            </button>
          </div>
        </div>

        <div className="form-actions">
          <Link href="/" className="secondary-button">
            Cancel
          </Link>
          <button type="submit" className="cta-button">
            Generate story
          </button>
        </div>
      </form>
    </section>
  );
}
