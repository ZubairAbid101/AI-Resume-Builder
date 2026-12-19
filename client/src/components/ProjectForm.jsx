import { GraduationCap, Plus, Trash2 } from 'lucide-react'
import React from 'react'

const ProjectForm = ({data, onChange}) => {

    const addProject = () => {
        const newProject = {
            name: "",
            type: "",
            description: ""
        }

        onChange([...data, newProject])
    }

    const removeProject = (index) => {
        const updatedProject = data.filter((_, i) => i !== index)
        onChange(updatedProject)
    }

    const updateProject = (index, field, value) => {
        const updatedProject = [...data]
        updatedProject[index] = {...updatedProject[index], [field]: value}
        onChange(updatedProject)
    }

  return (
    <div className='space-y-6'>
        <div className='flex items-center justify-between'>
            <div>
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Projects</h3>
                <p className='text-sm text-gray-500'>Add your project experience</p>
            </div>

            <button onClick={addProject} className='flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors'>
                <Plus className='size-4'/>
                Add Project
            </button>
        </div>

        {
            data.length === 0 ? (
                <div className='flex flex-col items-center text-center py-8 text-gray-500'>
                    <GraduationCap className='w-12 h-12 mx-auto mb-3 text-gray-300'/>
                    <p className='text-sm'>No projects added yet</p>
                    <p className='text-sm'>Click "Add Project" to get started</p>
                </div>
            ) : (
                <div className='space-y-4'>
                    {data.map((project, index) => (
                        <div key={index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
                            <div className='flex justify-between items-start'>
                                <h4>Project #{index+1}</h4>
                                <button onClick={() => removeProject(index)} className='text-red-500 hover:text-red-700 transition-colors'>
                                    <Trash2 className='size-4' />
                                </button>
                            </div>

                            <div className='grid gap-3'>
                                <input onChange={(e) => updateProject(index, "name", e.target.value)} type="text" value={project.name || ''} placeholder='Project Name' className='px-3 py-2 text-sm border border-gray-300 rounded-lg' />
                                <input onChange={(e) => updateProject(index, "type", e.target.value)} type="text" value={project.type || ''} placeholder='Project Type' className='px-3 py-2 text-sm border border-gray-300 rounded-lg' />
                                <textarea rows={4} onChange={(e) => updateProject(index, "description", e.target.value)} value={project.description || ''} placeholder='Describe your project...' className='w-full px-3 py-2 text-sm border border-gray-300 rounded-lg resize-none' />
                            </div>
                        </div>
                    ))}
                </div>
            )
        }
    </div>
  )
}

export default ProjectForm