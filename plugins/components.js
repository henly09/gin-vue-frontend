
import Vue from 'vue'
// components
import breadcrumbList from '~/components/breadcrumbs/breadcrumbList'


// SUPERADMIN-CUSTOMERS
// -- PROFILE --
import viewProfile from '~/components/admin/profile/viewProfile'

// -- PURCHASE REQUEST --
import pr from '~/components/admin/pr/pr'
import prTable from '~/components/admin/pr/prTable'
import createPr from '~/components/admin/pr/createPr'
import editPr from '~/components/admin/pr/editPr'
import viewPr from '~/components/admin/pr/viewPr'
import searchFilterPr from '~/components/admin/pr/searchFilterPr'
import viewFilePr from '~/components/admin/pr/dialogsPr/viewFilePR'

// -- PROCUREMENTS --
import procurements from '~/components/admin/procurement/procurements'
import searchFilterProcurment from '~/components/admin/procurement/searchFilterProcurment'
import procurementTable from '~/components/admin/procurement/procurementTable'
import createProcurement from '~/components/admin/procurement/createProcurement'
import editProcurement from '~/components/admin/procurement/editProcurement'
import viewProcurement from '~/components/admin/procurement/viewProcurement'

// USER PPMP
import filtersPpmp from '~/components/admin/ppmp/filtersPpmp.vue'
import tablePpmp from '~/components/admin/ppmp/tablePpmp.vue'
import addPpmp from '~/components/admin/ppmp/addPpmp/addPpmp'
import addDialogAddPpmpDetails from '~/components/admin/ppmp/addPpmp/dialogAddPpmpDetails'
import addDialogEditPpmpDetails from '~/components/admin/ppmp/addPpmp/dialogEditPpmpDetails'
import ppmp from '~/components/admin/ppmp/ppmp'
import editPpmp from '~/components/admin/ppmp/editPpmp/editPpmp'
import editDialogAddPpmpDetails from '~/components/admin/ppmp/editPpmp/dialogAddPpmpDetails'
import editDialogEditPpmpDetails  from '~/components/admin/ppmp/editPpmp/dialogEditPpmpDetails'
// <-- view ppmp -->
import viewPpmp  from '~/components/admin/ppmp/viewPpmp/viewPpmp'
import dialogViewCategoryItems  from '~/components/admin/ppmp/editPpmp/dialogEditPpmpDetails'
// <-- upload ppmp -->
import uploadFIle  from '~/components/admin/ppmp/uplaodFile/uploadFIle'

// USER PPMP-CONSOLIDATED 
import ppmpConsolidated  from '~/components/admin/ppmp-consolidated/ppmpConsolidated'
import ppmpConsolidatedFilter  from '~/components/admin/ppmp-consolidated/filterPpmpConsolidate'
import ppmpConsolidatedTable  from '~/components/admin/ppmp-consolidated/tablePpmpConsolidated'
import ppmpConsolidate  from '~/components/admin/ppmp-consolidated/consolidate/consolidate-ppmp'
import uploadFIlePpmpConso  from '~/components/admin/ppmp-consolidated/uploadFile/uploadFIle'
import uploadRFP  from '~/components/admin/ppmp-consolidated/uploadFile/uploadRFP'
import viewPpmpConsolidated  from '~/components/admin/ppmp-consolidated/viewPpmpConsolidated/viewPpmpConsolidated'
import uploadAbstract  from '~/components/admin/ppmp-consolidated/uploadFile/uploadAbstract'
import uploadPr  from '~/components/admin/ppmp-consolidated/uploadFile/uploadPr'
// ABSTRACT
import abstractFields  from '~/components/admin/ppmp-consolidated/abstract/abstractFields'
import searchFilterAbstract  from '~/components/admin/ppmp-consolidated/abstract/searchFilterAbstract'
import tableAbstract  from '~/components/admin/ppmp-consolidated/abstract/tableAbstract'

// -- RECOGNITIONS --
import recognitions from '~/components/admin/recognition/recognitions'
import recognitionTable from '~/components/admin/recognition/recognitionTable'
import viewRecognition from '~/components/admin/recognition/viewRecognition'
import addAward from '~/components/admin/recognition/addAward'
import searchFilterRecognition from '~/components/admin/recognition/searchFilterRecognition'
import viewPdf from '~/components/admin/recognition/recognitionDialogs/viewPdf'
import viewImage from '~/components/admin/recognition/recognitionDialogs/viewImage'
import updateAward from '~/components/admin/recognition/recognitionDialogs/updateAward'

// -- DEPARTMENTS --
import departments from '~/components/admin/department/departments'
import departmentTable from '~/components/admin/department/departmentTable'
import searchFilterDepartment from '~/components/admin/department/searchFilterDepartment'
import createDepartment from '~/components/admin/department/createDepartment'
import editDepartment from '~/components/admin/department/editDepartment'
import viewDepartment from '~/components/admin/department/viewDepartment'

// -- CATEGORIES --
import categories from '~/components/admin/category/categories'
import categoryTable from '~/components/admin/category/categoryTable'
import searchFilterCategory from '~/components/admin/category/searchFilterCategory'
import createCategory from '~/components/admin/category/createCategory'
import viewCategory from '~/components/admin/category/viewCategory'
import editCategory from '~/components/admin/category/editCategory'
import addCategoryItems from '~/components/admin/category/categitem/addCategoryItems'
import viewCategoryItems from '~/components/admin/category/categitem/viewCategoryItems'
import editCategoryItems from '~/components/admin/category/categitem/editCategoryItems'

// -- APP --
import app from '~/components/admin/app/app'
import tableApp from '~/components/admin/app/tableApp'
import filterApp from '~/components/admin/app/filterApp'
import generateApp from '~/components/admin/app/generate/generate'

// -- PDFS --
import ppmpHtml from '~/components/admin/pdfs/ppmp'
import ppmpConsolidatedHtml from '~/components/admin/pdfs/ppmpConsolidated'
import appHtml from '~/components/admin/pdfs/app'
import rfp from '~/components/admin/pdfs/rfp'
import abstract from '~/components/admin/pdfs/abstract'
import prPdf from '~/components/admin/pdfs/pr'

//POSITION_IMPORT
import positiontable from '~/components/admin/positions/positiontable'
import positionCreate from '~/components/admin/positions/positionCreate/createposition'
import positionEdit from '~/components/admin/positions/positionEdit/editposition'
import positionView from '~/components/admin/positions/positionView/viewposition'

//CATEGORIESREVISION_IMPORT
import categoryRevisiontable from '~/components/admin/categoriesRevision/categoryRevisiontable'
import categoryCreate from '~/components/admin/categoriesRevision/createCategoryRevision/CategoryRevisionCreate'
import categoryEdit from '~/components/admin/categoriesRevision/editCategoryRevision/CategoryRevisionEdit'
import categoryView from '~/components/admin/categoriesRevision/viewCategoryRevision/CategoryRevisionView'

//USER_REVISION_IMPORTS
import userRevisionTable from '~/components/admin/userRevision/userRevisionTable'
import createUserRevision from '~/components/admin/userRevision/userRevisioncreate/createUserRevision'
import editUserRevision from '~/components/admin/userRevision/userRevisionedit/editUserRevision'
import viewUserRevision from '~/components/admin/userRevision/userRevisionview/viewUserRevision'

//PPMP_REVISION_IMPORTS
import ppmpRevisionTable from '~/components/admin/ppmpRevision/ppmpRevisionTable'
import ppmpcreate from '~/components/admin/ppmpRevision/ppmpRevisionCreate/ppmpcreate'
import ppmpedit from '~/components/admin/ppmpRevision/ppmpRevisionEdit/ppmpedit'
import ppmpview from '~/components/admin/ppmpRevision/ppmpRevisionView/ppmpview'

//ROLES_IMPORTS
import rolesTable from '~/components/admin/roles/rolesTable'
import rolesCreate from '~/components/admin/roles/rolesCreate/createroles'
import rolesEdit from '~/components/admin/roles/rolesEdit/editroles'
import rolesView from '~/components/admin/roles/rolesView/viewroles'

//USER_ROLES_IMPORT
import UserRolesTable from '~/components/admin/userRoles/userRolesTable'
import UserRolesCreate from '~/components/admin/userRoles/createUserRoles/userRolesCreate'
import UserRolesEdit from '~/components/admin/userRoles/editUserRoles/userRolesEdit'
import UserRolesView from '~/components/admin/userRoles/viewUserRoles/userRolesView'

//PROCUREMENT_REVISION_IMPORT
import procurementRevisionTable from '~/components/admin/procurementRevision/procurementRevisionTable'
import procurementRevisionCreate from '~/components/admin/procurementRevision/procurementRevisionCreate/procurementRevisionCreate'
import procurementRevisionEdit from '~/components/admin/procurementRevision/procurementRevisionEdit/procurementRevisionEdit'
import procurementRevisionView from '~/components/admin/procurementRevision/procurementRevisionView/procurementRevisionView'

//OFFICERS IMPORT
import officersTable from '~/components/admin/officers/officersTable'
import createOfficers from '~/components/admin/officers/createOfficers/createOfficers'
import editOfficers from '~/components/admin/officers/editOfficers/editOfficers'
import viewOfficers from '~/components/admin/officers/viewOfficers/viewOfficers'

//USERPOSITION IMPORTS
import userPositionsTable from '~/components/admin/userPositions/userPositionsTable'
import userPositionsCreate from '~/components/admin/userPositions/userPositionsCreate/userPositionsCreate'
import userPositionsEdit from '~/components/admin/userPositions/userPositionsEdit/userPositionsEdit'
import userPositionsView from '~/components/admin/userPositions/userPositionsView/userPositionsView'



// UPLOADED-PLUGIN
import { Icon } from '@iconify/vue2';

const components = {
  // multi-role
  breadcrumbList,
  // Choices,

  // SUPERADMIN
  // -- PROFILE --
  viewProfile,

  // -- PURCHASE REQUEST --
  pr,
  prTable,
  createPr,
  editPr,
  viewPr,
  searchFilterPr,
  viewFilePr,
  
  // -- PROCUREMENTS --
  procurements,
  searchFilterProcurment,
  procurementTable,
  createProcurement,
  editProcurement,
  viewProcurement,
  // END-USER
  addPpmp,
  addDialogEditPpmpDetails,
  addDialogAddPpmpDetails,
  editPpmp,
  editDialogAddPpmpDetails,
  editDialogEditPpmpDetails,
  filtersPpmp,
  tablePpmp,
  ppmp,
  viewPpmp,
  dialogViewCategoryItems,
  uploadFIle,

  // PPMP-CONSOLIDATED
  ppmpConsolidated,
  ppmpConsolidate,
  ppmpConsolidatedFilter,
  ppmpConsolidatedTable,
  uploadFIlePpmpConso,
  uploadRFP,
  viewPpmpConsolidated,
  uploadAbstract,
  uploadPr,
  // ABSTRACT
  abstractFields,
  searchFilterAbstract,
  tableAbstract,

  // RECOGNITIONS
  recognitions,
  recognitionTable,
  viewRecognition,
  addAward,
  searchFilterRecognition,
  viewPdf,
  viewImage,
  updateAward,

  // DEPARTMENTS
  departments,
  departmentTable,
  searchFilterDepartment,
  createDepartment,
  editDepartment,
  viewDepartment,

  // CATEGORIES
  categories,
  categoryTable,
  searchFilterCategory,
  createCategory,
  viewCategory,
  editCategory,
  addCategoryItems,
  viewCategoryItems,
  editCategoryItems,

  // APP
  app,
  tableApp,
  filterApp,
  generateApp,

  // PDFS
  ppmpHtml,
  ppmpConsolidatedHtml,
  appHtml,
  rfp,
  abstract,
  prPdf,
  
  // PLUGINS
  Icon,
  
  //POSITIONS
  positiontable,
  positionCreate,
  positionEdit,
  positionView,

  //CATEGORIES_REVISION
  categoryRevisiontable,
  categoryCreate,
  categoryEdit,
  categoryView,

  //USER_REVISION
  userRevisionTable,
  createUserRevision,
  editUserRevision,
  viewUserRevision,

  //PPMP_REVISION
  ppmpRevisionTable,
  ppmpcreate,
  ppmpedit,
  ppmpview,

  //ROLES
  rolesTable,
  rolesCreate,
  rolesEdit,
  rolesView,

  // USER ROLES
  UserRolesTable,
  UserRolesCreate,
  UserRolesEdit,
  UserRolesView,

  //PROCUREMENT_REIVISION
  procurementRevisionTable,
  procurementRevisionCreate,
  procurementRevisionEdit,
  procurementRevisionView,

  //OFFICERS
  officersTable,
  createOfficers,
  editOfficers,
  viewOfficers,

  //USER POSITIONS
  userPositionsTable,
  userPositionsCreate,
  userPositionsEdit,
  userPositionsView
}


Object.entries(components).forEach(([name, component]) => {
  Vue.component(name, component)
})
