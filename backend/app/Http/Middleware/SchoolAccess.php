<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class SchoolAccess
{
    public function handle(Request $request, Closure $next)
    {
        $school = $request->user()->institution;
        if (!$school || $request->is('api/v1/logout', 'api/v1/super-admin/*')) {
            return $next($request);
        }
        abort_unless($school->isAvailable(), 403, 'School unavailable.');
        // Older forms send the first institution's ID even for other schools.
        $request->merge(['institution_id' => $school->id]);
        $request->query->set('institution_id', $school->id);
        foreach ($request->route()->parameters() as $record) {
            if ($record instanceof \Illuminate\Database\Eloquent\Model
                && array_key_exists('institution_id', $record->getAttributes())) {
                abort_unless((int) $record->institution_id === (int) $school->id, 404);
            }
        }

        // Scope school-owned lists, including queries without explicit filters.
        // Community posts intentionally allow cross-school visibility.
        foreach ([
            'AcademicSession', 'Assignment', 'Book', 'BookIssue', 'ClassModel',
            'ClassRoutine', 'Discount', 'EBook', 'Employee', 'ExamComponent',
            'ExamTerm', 'FeeHead', 'FeeStructure', 'GradeRule', 'Guardian',
            'IdCardCustomField', 'IdCardTemplate', 'Invoice', 'LandingPageConfig',
            'LessonPlan', 'MessageLog', 'Notice', 'Payment', 'ResultConfig',
            'ResultSummary', 'Shift', 'Student', 'StudyMaterial', 'Subject',
        ] as $name) {
            $model = 'App\\Models\\'.$name;
            $model::addGlobalScope('school', static function ($query) use ($school) {
                $query->where($query->getModel()->qualifyColumn('institution_id'), $school->id);
            });
        }
        $modules = [
            'fees' => ['fees', 'fee-heads', 'fee-structures', 'invoices', 'payments', 'discounts'],
            'attendance' => ['attendance', 'section-attendance', 'staff-attendance'],
            'exams' => ['exam-terms', 'exam-routines', 'marks', 'results', 'result-cards', 'component-marks', 'grade-rules'],
            'notices' => ['notices'],
            'landing_page' => ['landing-page'],
        ];
        foreach ($modules as $feature => $paths) {
            if (!$school->hasFeature($feature) && array_intersect($paths, $request->segments())) {
                abort(403, 'Module disabled for this school.');
            }
        }
        return $next($request);
    }
}
