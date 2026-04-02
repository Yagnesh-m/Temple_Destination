const LeftSidebar = () => {
  return (
    <div className="space-y-6">

      {/* Featured */}
      <div className="bg-white shadow rounded-lg p-4 text-center">
        <h2 className="font-bold mb-2">Featured</h2>
        <img 
          src="https://imgs.search.brave.com/of4vdXlecG_HVlSHAIRY_fo3j99RBc9Onb8eFpylJlo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWdj/bGQueWF0cmEuY29t/L3l0aW1hZ2VzL2lt/YWdlLy91cGxvYWQv/Y19maWxsLHdfMTQw/MCxoXzUxMCxxXzEw/MC92Mjc2NzgyOTY2/NS9UZW1wbGVzL3No/dXR0ZXJzdG9ja18x/MDk0NjE1Mzg3X3Jk/N0tSUy5qcGc" 
          className="w-full h-32 object-contain"
        />
      </div>

      {/* Recently Edited */}
      <div className="bg-white shadow rounded-lg p-4 text-center">
        <h2 className="font-bold mb-2">Recently Edited</h2>
        <img 
          src="https://imgs.search.brave.com/NOXcbyM-EEQISGM77Je9hyqFaY9jmBk4PPFRSUXBjwA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2E5LzIw/LzBkL2E5MjAwZDIw/NzlmZjY2ZDU4M2Yw/OWQ1OTI2M2ZlZWI4/LmpwZw" 
          className="w-full h-32 object-contain"
        />
      </div>

    </div>
  )
}

export default LeftSidebar