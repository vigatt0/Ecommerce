import { ref, computed } from 'vue'
import projectsData from '@/data/projects.json'

export function useProjects() {
  const projects = ref(projectsData.projects)
  const categories = ref(projectsData.categories)
  const selectedCategory = ref('all')
  const isLoading = ref(false)

  // Filter projects by category
  const filteredProjects = computed(() => {
    if (selectedCategory.value === 'all') {
      return projects.value
    }
    return projects.value.filter(project => project.category === selectedCategory.value)
  })

  // Get featured projects
  const featuredProjects = computed(() => {
    return projects.value.filter(project => project.featured)
  })

  // Get project by ID
  const getProjectById = (id) => {
    return projects.value.find(project => project.id === parseInt(id))
  }

  // Set active category
  const setCategory = (categoryId) => {
    selectedCategory.value = categoryId
  }

  // Get all unique technologies
  const allTechnologies = computed(() => {
    const techs = new Set()
    projects.value.forEach(project => {
      project.technologies.forEach(tech => techs.add(tech))
    })
    return Array.from(techs).sort()
  })

  // Get projects by technology
  const getProjectsByTechnology = (technology) => {
    return projects.value.filter(project => 
      project.technologies.includes(technology)
    )
  }

  return {
    projects,
    categories,
    selectedCategory,
    isLoading,
    filteredProjects,
    featuredProjects,
    allTechnologies,
    getProjectById,
    setCategory,
    getProjectsByTechnology
  }
}