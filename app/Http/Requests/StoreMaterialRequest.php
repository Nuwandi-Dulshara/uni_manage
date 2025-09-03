<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMaterialRequest extends FormRequest
{
    public function authorize(): bool
    {
        // gate this however you like (e.g., only lecturers/admins)
        return auth()->check();
    }

    public function rules(): array
    {
        $maxMb = (int) (env('MATERIALS_MAX_MB', 50));
        $maxKb = $maxMb * 1024; // Laravel expects KB for 'max:'

        $allowed = env('MATERIALS_ALLOWED', 'mp4,avi,mov,pdf,ppt,pptx,doc,docx,xls,xlsx,jpg,jpeg,png');

        return [
            'course_id'   => ['required','exists:courses,id'],
            'topic_id'    => ['nullable','exists:topics,id'],
            'title'       => ['required','string','max:255'],
            'description' => ['nullable','string','max:2000'],
            'file'        => ["required","file","mimes:$allowed","max:$maxKb"],
        ];
    }

    public function messages(): array
    {
        return [
            'file.mimes' => 'Allowed types: '.env('MATERIALS_ALLOWED'),
            'file.max'   => 'File too large. Max '.$this->maxMb().' MB',
        ];
    }

    private function maxMb(): int
    {
        return (int) env('MATERIALS_MAX_MB', 50);
    }
}
