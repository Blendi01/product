import React, { useState, useEffect } from 'react'
import './Generalinfo.css'

const Generalinfo = ({ selectedImages, onBack }) => {
  const [currentStep, setCurrentStep] = useState('general') 
  const [type, setType] = useState('Physical')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [costPrice, setCostPrice] = useState('')
  const [retailPrice, setRetailPrice] = useState('')
  const [productOnSale, setProductOnSale] = useState(false)
  const [discount, setDiscount] = useState('')
  const [discountType, setDiscountType] = useState('%')
  const [saleStartDate, setSaleStartDate] = useState('')
  const [saleEndDate, setSaleEndDate] = useState('')
  const [productCategory, setProductCategory] = useState('')
  const [relatedProducts, setRelatedProducts] = useState('')
  const [featuredProduct, setFeaturedProduct] = useState(false)
  const [productSoldOut, setProductSoldOut] = useState(false)
  const [showProduct, setShowProduct] = useState(true)
  const [productImage, setProductImage] = useState(null)

  useEffect(() => {
    if (selectedImages && selectedImages.length > 0) {
      setProductImage(selectedImages[0])
    }
  }, [selectedImages])
  
  const [trackInventory, setTrackInventory] = useState(true)
  const [stock, setStock] = useState('20')
  const [sku, setSku] = useState('762423039848689')
  const [weight, setWeight] = useState('22 KG')

  const [productOptions, setProductOptions] = useState({
    colors: ['Blue', 'Green', 'Orange'],
    sizes: ['36', '37', '38'],
    materials: ['Cotton', 'Polyester', 'Linen']
  })

  const [isEditingOptions, setIsEditingOptions] = useState(false)
  const [newOptionValue, setNewOptionValue] = useState('')
  const [editingOptionType, setEditingOptionType] = useState('')

  const [allVariants, setAllVariants] = useState([])

  const [currentVariantIndex, setCurrentVariantIndex] = useState(0)
  const [isEditingVariants, setIsEditingVariants] = useState(false)

  const [selectedOptions, setSelectedOptions] = useState({
    color: '',
    size: '',
    material: ''
  })

  const [specifications, setSpecifications] = useState([
    { option: 'Material', value: 'Polyester' },
    { option: 'Type', value: 'Hoodie' },
    { option: 'Sex', value: 'Men' },
    { option: 'Main series', value: 'Jsy' },
    { option: 'Material', value: 'Cotton' }
  ])
  const [isEditingSpecs, setIsEditingSpecs] = useState(false)
  const [newSpecOption, setNewSpecOption] = useState('')
  const [newSpecValue, setNewSpecValue] = useState('')

  const calculateDiscountedPrice = () => {
    if (!productOnSale || !discount || !retailPrice) return ''
    const retail = parseFloat(retailPrice)
    const disc = parseFloat(discount)
    if (discountType === '%') {
      return (retail - (retail * disc) / 100).toFixed(2)
    } else {
      return (retail - disc).toFixed(2)
    }
  }

  const handleNextStep = () => {
    if (currentStep === 'general') {
      setCurrentStep('inventory')
    } else if (currentStep === 'inventory') {
      setCurrentStep('options')
    } else if (currentStep === 'options') {
      setCurrentStep('specifications')
    }
  }

  const handleBackStep = () => {
    if (currentStep === 'general') {
      if (onBack) onBack()
    } else if (currentStep === 'inventory') {
      setCurrentStep('general')
    } else if (currentStep === 'options') {
      setCurrentStep('inventory')
    } else if (currentStep === 'specifications') {
      setCurrentStep('options')
    }
  }

  const handleEditOptions = () => {
    setIsEditingOptions(true)
  }

  const handleSaveOptions = () => {
    if (newOptionValue.trim() && editingOptionType) {
      setProductOptions(prev => ({
        ...prev,
        [editingOptionType]: [...prev[editingOptionType], newOptionValue.trim()]
      }))
      setNewOptionValue('')
      setEditingOptionType('')
    }
    setIsEditingOptions(false)
  }

  const handleCancelEdit = () => {
    setIsEditingOptions(false)
    setNewOptionValue('')
    setEditingOptionType('')
  }

  const handleDeleteOption = (optionType, optionValue) => {
    setProductOptions(prev => ({
      ...prev,
      [optionType]: prev[optionType].filter(option => option !== optionValue)
    }))
  }

  const handleAddOption = (optionType) => {
    setEditingOptionType(optionType)
    setNewOptionValue('')
  }

  const generateAllVariants = () => {
    const newVariants = []
    productOptions.colors.forEach(color => {
      productOptions.sizes.forEach(size => {
        productOptions.materials.forEach(material => {
          newVariants.push({
            color,
            size,
            material,
            price: retailPrice || '0.00',
            salePrice: calculateDiscountedPrice() || retailPrice || '0.00',
            image: null
          })
        })
      })
    })
    setAllVariants(newVariants)
  }

  const getCurrentVariant = () => {
    if (allVariants.length > 0 && currentVariantIndex < allVariants.length) {
      return [allVariants[currentVariantIndex]]
    }
    return []
  }

  useEffect(() => {
    if (isEditingVariants) {
      generateAllVariants()
    }
  }, [productOptions, retailPrice, productOnSale, discount, discountType])

  const updateVariantPrice = (index, price) => {
    setAllVariants(prev => prev.map((variant, i) => i === currentVariantIndex ? { ...variant, price } : variant))
  }

  const updateVariantSalePrice = (index, salePrice) => {
    setAllVariants(prev => prev.map((variant, i) => i === currentVariantIndex ? { ...variant, salePrice } : variant))
  }

  
  const handleVariantImageChange = (index, e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const reader = new FileReader()
      reader.onload = (event) => {
        setAllVariants(prev => prev.map((variant, i) => i === currentVariantIndex ? { ...variant, image: event.target.result } : variant))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleEditVariants = () => {
    if (!isEditingVariants) {
      generateAllVariants()
      setCurrentVariantIndex(0)
    }
    setIsEditingVariants(!isEditingVariants)
  }

  const handleSaveVariant = () => {
    if (allVariants.length > 0 && currentVariantIndex < allVariants.length) {
      if (currentVariantIndex < allVariants.length - 1) {
        setCurrentVariantIndex(prev => prev + 1)
      } else {
        setIsEditingVariants(false)
      }
    }
  }

  const renderGeneralInfo = () => (
    <>
      <h2>General Info</h2>
      <form>
        <div className="form-group">
          <label>Type</label>
          <select value={type} onChange={e => setType(e.target.value)}>
            <option value="Physical">Physical</option>
            <option value="Digital">Digital</option>
          </select>
        </div>
        <div className="form-group">
          <label>Name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} />
        </div>
        <div className="form-row">
          <div className="form-group half-width">
            <label>Cost Price</label>
            <input type="number" value={costPrice} onChange={e => setCostPrice(e.target.value)} />
          </div>
          <div className="form-group half-width">
            <label>Retail Price</label>
            <input type="number" value={retailPrice} onChange={e => setRetailPrice(e.target.value)} />
          </div>
        </div>
        <div className="form-group toggle-group">
          <label>Product on sale</label>
          <input type="checkbox" checked={productOnSale} onChange={e => setProductOnSale(e.target.checked)} />
        </div>
        {productOnSale && (
          <>
            <div className="form-row">
              <div className="form-group half-width">
                <label>Discount</label>
                <input type="number" value={discount} onChange={e => setDiscount(e.target.value)} />
              </div>
              <div className="form-group discount-type-toggle">
                <button type="button" className={discountType === '%' ? 'active' : ''} onClick={() => setDiscountType('%')}>%</button>
                <button type="button" className={discountType === '$' ? 'active' : ''} onClick={() => setDiscountType('$')}>$</button>
              </div>
              <div className="form-group half-width">
                <label>Discounted Price</label>
                <input type="text" value={calculateDiscountedPrice()} readOnly />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group half-width">
                <label>Sale start date</label>
                <input type="date" value={saleStartDate} onChange={e => setSaleStartDate(e.target.value)} />
              </div>
              <div className="form-group half-width">
                <label>Sale end date</label>
                <input type="date" value={saleEndDate} onChange={e => setSaleEndDate(e.target.value)} />
              </div>
            </div>
          </>
        )}
        <div className="form-row">
          <div className="form-group half-width">
            <label>Product Category</label>
            <select value={productCategory} onChange={e => setProductCategory(e.target.value)}>
              <option value="">Select Category</option>
              <option value="Category 1">Category 1</option>
              <option value="Category 2">Category 2</option>
            </select>
          </div>
          <div className="form-group half-width">
            <label>Related Products</label>
            <select value={relatedProducts} onChange={e => setRelatedProducts(e.target.value)}>
              <option value="">Select Related Product</option>
              <option value="Product 1">Product 1</option>
              <option value="Product 2">Product 2</option>
            </select>
          </div>
        </div>
        <div className="form-group toggle-group">
          <label>Featured Product</label>
          <input type="checkbox" checked={featuredProduct} onChange={e => setFeaturedProduct(e.target.checked)} />
        </div>
        <div className="form-group toggle-group">
          <label>Product Sold Out</label>
          <input type="checkbox" checked={productSoldOut} onChange={e => setProductSoldOut(e.target.checked)} disabled={!featuredProduct} />
        </div>
        <div className="form-group toggle-group">
          <label>Show this product on products page</label>
          <input type="checkbox" checked={showProduct} onChange={e => setShowProduct(e.target.checked)} />
        </div>
      </form>
    </>
  )

  const renderInventory = () => (
    <>
      <h2>Inventory</h2>
      <form>
        <div className="form-group toggle-group">
          <label>Track product inventory</label>
          <input type="checkbox" checked={trackInventory} onChange={e => setTrackInventory(e.target.checked)} />
        </div>
        <div className="form-row">
          <div className="form-group half-width">
            <label>Stock</label>
            <input type="number" value={stock} onChange={e => setStock(e.target.value)} />
          </div>
          <div className="form-group half-width">
            <label>Product code (SKU)</label>
            <input type="text" value={sku} onChange={e => setSku(e.target.value)} />
          </div>
        </div>
        <div className="form-group">
          <label>Weight</label>
          <input type="text" value={weight} onChange={e => setWeight(e.target.value)} />
        </div>
      </form>
    </>
  )

  const renderOptions = () => (
    <>
      <h2>Product Options</h2>
      <div className="options-container">
        <div className="options-header">
          <p>Add multiple options like size, colors, etc.</p>
          <button
            type="button"
            className="edit-options-btn"
            onClick={handleEditOptions}
          >
            Edit Options <span className="edit-icon">✏️</span>
          </button>
        </div>

        {isEditingOptions && (
          <div className="edit-options-panel">
            <div className="edit-options-form">
              <div className="form-group">
                <label>Add New Option</label>
                <div className="form-row">
                  <select
                    value={editingOptionType}
                    onChange={e => setEditingOptionType(e.target.value)}
                  >
                    <option value="">Select option type</option>
                    <option value="colors">Color</option>
                    <option value="sizes">Size</option>
                    <option value="materials">Material</option>
                  </select>
                  <input
                    type="text"
                    value={newOptionValue}
                    onChange={e => setNewOptionValue(e.target.value)}
                    placeholder="Enter option value"
                  />
                  <button
                    type="button"
                    className="add-option-btn"
                    onClick={handleSaveOptions}
                    disabled={!newOptionValue.trim() || !editingOptionType}
                  >
                    Add
                  </button>
                </div>
              </div>
              <div className="form-group">
                <button
                  type="button"
                  className="cancel-edit-btn"
                  onClick={handleCancelEdit}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="option-group">
          <div className="option-group-header">
            <h3>COLOR</h3>
            {isEditingOptions && (
              <button
                type="button"
                className="add-option-type-btn"
                onClick={() => handleAddOption('colors')}
              >
                + Add Color
              </button>
            )}
          </div>
          <div className="option-values">
            {productOptions.colors.map((color, index) => (
              <div key={index} className="option-item">
                <button
                  type="button"
                  className={`option-btn ${allVariants[currentVariantIndex]?.color === color ? 'active' : ''}`}
                  onClick={() => {
                    if (isEditingVariants && allVariants.length > 0) {
                      setAllVariants(prev => prev.map((variant, i) => i === currentVariantIndex ? { ...variant, color } : variant))
                    } else {
                      setSelectedOptions(prev => ({ ...prev, color }))
                    }
                  }}
                >
                  {color}
                </button>
                {isEditingOptions && (
                  <button
                    type="button"
                    className="delete-option-btn"
                    onClick={() => handleDeleteOption('colors', color)}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="option-group">
          <div className="option-group-header">
            <h3>SIZE</h3>
            {isEditingOptions && (
              <button
                type="button"
                className="add-option-type-btn"
                onClick={() => handleAddOption('sizes')}
              >
                + Add Size
              </button>
            )}
          </div>
          <div className="option-values">
            {productOptions.sizes.map((size, index) => (
              <div key={index} className="option-item">
                <button
                  type="button"
                  className={`option-btn ${allVariants[currentVariantIndex]?.size === size ? 'active' : ''}`}
                  onClick={() => {
                    if (isEditingVariants && allVariants.length > 0) {
                      setAllVariants(prev => prev.map((variant, i) => i === currentVariantIndex ? { ...variant, size } : variant))
                    } else {
                      setSelectedOptions(prev => ({ ...prev, size }))
                    }
                  }}
                >
                  {size}
                </button>
                {isEditingOptions && (
                  <button
                    type="button"
                    className="delete-option-btn"
                    onClick={() => handleDeleteOption('sizes', size)}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="option-group">
          <div className="option-group-header">
            <h3>MATERIAL</h3>
            {isEditingOptions && (
              <button
                type="button"
                className="add-option-type-btn"
                onClick={() => handleAddOption('materials')}
              >
                + Add Material
              </button>
            )}
          </div>
          <div className="option-values">
            {productOptions.materials.map((material, index) => (
              <div key={index} className="option-item">
                <button
                  type="button"
                  className={`option-btn ${allVariants[currentVariantIndex]?.material === material ? 'active' : ''}`}
                  onClick={() => {
                    if (isEditingVariants && allVariants.length > 0) {
                      setAllVariants(prev => prev.map((variant, i) => i === currentVariantIndex ? { ...variant, material } : variant))
                    } else {
                      setSelectedOptions(prev => ({ ...prev, material }))
                    }
                  }}
                >
                  {material}
                </button>
                {isEditingOptions && (
                  <button
                    type="button"
                    className="delete-option-btn"
                    onClick={() => handleDeleteOption('materials', material)}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="variants-section">
          <div className="variants-header">
            <span className="toggle-icon">▶</span>
            <h3>Variants</h3>
            <button
              type="button"
              className="edit-variants-btn"
              onClick={handleEditVariants}
            >
              {isEditingVariants ? 'Save Variants' : 'Edit Variants'}
            </button>
          </div>
          <p className="variants-description">Set different pricing and options for variants</p>

          {isEditingVariants && getCurrentVariant().length > 0 && (
            <div className="variants-table-container">
              <table className="variants-table">
                <thead>
                  <tr>
                    <th>COLOR</th>
                    <th>SIZE</th>
                    <th>MATERIAL</th>
                    <th>PRICE</th>
                    <th>SALE PRICE</th>
                    <th>IMAGES</th>
                  </tr>
                </thead>
                <tbody>
                  {getCurrentVariant().map((variant, index) => (
                    <tr key={index}>
                      <td>{variant.color}</td>
                      <td>{variant.size}</td>
                      <td>{variant.material}</td>
                      <td>
                        <input
                          type="number"
                          value={variant.price}
                          onChange={e => updateVariantPrice(index, e.target.value)}
                          className="variant-input"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={variant.salePrice}
                          onChange={e => updateVariantSalePrice(index, e.target.value)}
                          className="variant-input"
                        />
                      </td>
                      <td>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={e => handleVariantImageChange(index, e)}
                          className="variant-file-input"
                        />
                        {variant.image && (
                          <img src={variant.image} alt="Variant" className="variant-image" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="variant-navigation">
                <p>Variant {currentVariantIndex + 1} of {allVariants.length}</p>
                <button
                  type="button"
                  className="save-variant-btn"
                  onClick={handleSaveVariant}
                  disabled={currentVariantIndex >= allVariants.length - 1}
                >
                  Save and Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )

  const renderSpecifications = () => (
    <>
      <h2>Specifications</h2>
      <div className="specifications-list">
        <div className="options-header">
          <p>Add product specifications and details.</p>
          <button
            type="button"
            className="edit-options-btn"
            onClick={() => setIsEditingSpecs(!isEditingSpecs)}
          >
            {isEditingSpecs ? 'Save' : 'Edit'} <span className="edit-icon">✏️</span>
          </button>
        </div>

        {isEditingSpecs && (
          <div className="edit-options-panel">
            <div className="edit-options-form">
              <div className="form-group">
                <label>Add New Specification</label>
                <div className="form-row">
                  <input
                    type="text"
                    value={newSpecOption}
                    onChange={e => setNewSpecOption(e.target.value)}
                    placeholder="Specification option (e.g., Material)"
                  />
                  <input
                    type="text"
                    value={newSpecValue}
                    onChange={e => setNewSpecValue(e.target.value)}
                    placeholder="Value (e.g., Cotton)"
                  />
                  <button
                    type="button"
                    className="add-option-btn"
                    onClick={() => {
                      if (newSpecOption.trim() && newSpecValue.trim()) {
                        setSpecifications(prev => [...prev, { option: newSpecOption.trim(), value: newSpecValue.trim() }])
                        setNewSpecOption('')
                        setNewSpecValue('')
                      }
                    }}
                    disabled={!newSpecOption.trim() || !newSpecValue.trim()}
                  >
                    Add
                  </button>
                </div>
              </div>
              <div className="form-group">
                <button
                  type="button"
                  className="cancel-edit-btn"
                  onClick={() => {
                    setIsEditingSpecs(false)
                    setNewSpecOption('')
                    setNewSpecValue('')
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {specifications.map((spec, index) => (
          <div key={index} className="spec-item">
            <div className="spec-label">{spec.option}</div>
            <div className="spec-arrow">→</div>
            <div className="spec-value">{spec.value}</div>
            {isEditingSpecs && (
              <button
                type="button"
                className="delete-option-btn"
                onClick={() => {
                  setSpecifications(prev => prev.filter((_, i) => i !== index))
                }}
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  )

  return (
    <div className="generalinfo-page">
      <div className="generalinfo-container compact">
        <div className="form-section">
          {currentStep === 'general' ? renderGeneralInfo() :
           currentStep === 'inventory' ? renderInventory() :
           currentStep === 'options' ? renderOptions() :
           renderSpecifications()}

          <div className="form-navigation">
            <button
              type="button"
              className="nav-button back-button"
              onClick={handleBackStep}
            >
              ← Back
            </button>
            <button
              type="button"
              className="nav-button next-button"
              onClick={handleNextStep}
              disabled={currentStep === 'specifications'}
            >
              {currentStep === 'specifications' ? 'Finish' : 'Next Step →'}
            </button>
          </div>
        </div>
        <div className="preview-section">
          <h2>Live Preview</h2>
          <div className="live-preview-box">
            <div className="product-image-placeholder">
              {productImage ? (
                <img src={productImage} alt="Product" className="product-image" />
              ) : (
                <div className="image-placeholder">Image</div>
              )}
            </div>
            <div className="product-info">
              <h3>{name || 'Product Name'}</h3>
              <p>{description || 'Product description will appear here.'}</p>
              <p>
                Price: {productOnSale ? calculateDiscountedPrice() || retailPrice : retailPrice || '$0.00'}
              </p>
            </div>
            <div className="product-options-preview">
              <h4>Options</h4>
              <div className="option-group">
                <h5>Color</h5>
                {productOptions.colors.map((color, index) => (
                  <button
                    key={index}
                    className={`option-btn ${selectedOptions.color === color ? 'active' : ''}`}
                    onClick={() => setSelectedOptions(prev => ({ ...prev, color }))}
                  >
                    {color}
                  </button>
                ))}
              </div>
              <div className="option-group">
                <h5>Size</h5>
                {productOptions.sizes.map((size, index) => (
                  <button
                    key={index}
                    className={`option-btn ${selectedOptions.size === size ? 'active' : ''}`}
                    onClick={() => setSelectedOptions(prev => ({ ...prev, size }))}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <div className="option-group">
                <h5>Material</h5>
                {productOptions.materials.map((material, index) => (
                  <button
                    key={index}
                    className={`option-btn ${selectedOptions.material === material ? 'active' : ''}`}
                    onClick={() => setSelectedOptions(prev => ({ ...prev, material }))}
                  >
                    {material}
                  </button>
                ))}
              </div>
            </div>
            <div className="selected-options">
              <h4>Selected Options</h4>
              <p>Color: {selectedOptions.color || 'None'}</p>
              <p>Size: {selectedOptions.size || 'None'}</p>
              <p>Material: {selectedOptions.material || 'None'}</p>
            </div>
            <div className="related-products">
              <h4>Related Products</h4>
              <ul>
                {relatedProducts ? (
                  <li>{relatedProducts}</li>
                ) : (
                  <li>No related products selected</li>
                )}
              </ul>
            </div>
            <div className="product-specifications">
              <h4>Specifications</h4>
              <table className="specs-table">
                <tbody>
                  {specifications.map((spec, index) => (
                    <tr key={index}>
                      <td className="spec-label-preview">{spec.option}</td>
                      <td className="spec-value-preview">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Generalinfo
