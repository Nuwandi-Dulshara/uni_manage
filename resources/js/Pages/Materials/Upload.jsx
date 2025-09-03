// resources/js/Pages/Materials/Upload.jsx
import { useForm } from '@inertiajs/react';

export default function Upload({ courses, topics = [] }) {
  const { data, setData, post, processing, reset, errors } = useForm({
    course_id: '',
    topic_id: '',
    title: '',
    description: '',
    file: null,
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('materials.store'), {
      forceFormData: true,
      onSuccess: () => reset(),
    });
  };

  return (
    <form onSubmit={submit} encType="multipart/form-data">
      <select value={data.course_id} onChange={e => setData('course_id', e.target.value)} required>
        <option value="">Select course</option>
        {courses.map(c => <option key={c.id} value={c.id}>{c.code} — {c.name}</option>)}
      </select>

      <select value={data.topic_id ?? ''} onChange={e => setData('topic_id', e.target.value || '')}>
        <option value="">(No topic)</option>
        {topics.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
      </select>

      <input
        type="text"
        placeholder="Title"
        value={data.title}
        onChange={e => setData('title', e.target.value)}
        required
      />

      <textarea
        placeholder="Description (optional)"
        value={data.description || ''}
        onChange={e => setData('description', e.target.value)}
      />

      <input
        type="file"
        onChange={(e) => setData('file', e.target.files[0])}
        required
      />

      {errors.file && <div style={{color:'red'}}>{errors.file}</div>}

      <button type="submit" disabled={processing}>
        {processing ? 'Uploading…' : 'Upload'}
      </button>
    </form>
  );
}
