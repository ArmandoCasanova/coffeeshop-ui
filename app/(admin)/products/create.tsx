import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  View,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MainPagesHeader } from '@/components/MainPagesHeader';
import { MainButton } from '@/components/MainButton';
import { ProductAdminService } from '@/services/productAdminService';
import { CategoryAdminService } from '@/services/categoryAdminService';
import { IngredientAdminService } from '@/services/ingredientAdminService';
import { CustomizationAdminService } from '@/services/customizationAdminService';
import {
  ProductCreateRequest,
  IngredientResponse,
  CustomizationGroupResponse,
} from '@/models/Admin';
import { useSnackbar } from '@/hooks/useSnackbar';
import {
  BasicInfoSection,
  CategoriesSection,
  CustomizationSection,
  IngredientsSection,
  GroupSelectionModal,
  CreateGroupModal,
  CustomizationGroupWithOptions,
  IngredientItem,
} from '@/components/AdminModule/ProductForm';

export default function ProductFormScreen() {
  const params = useLocalSearchParams();
  const productId = params.id as string | undefined;
  const isEditMode = !!productId;
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);

  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);

  const [selectedGroupsWithOptions, setSelectedGroupsWithOptions] = useState<
    CustomizationGroupWithOptions[]
  >([]);

  const [selectedIngredients, setSelectedIngredients] = useState<IngredientItem[]>([]);

  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showNewGroupModal, setShowNewGroupModal] = useState(false);
  const [newGroupSystemName, setNewGroupSystemName] = useState('');
  const [newGroupDisplayName, setNewGroupDisplayName] = useState('');

  const { data: categories, isPending: loadingCategories, isError: errorCategories } = useQuery({
    queryKey: ['admin-categories-all'],
    queryFn: () => CategoryAdminService.getAllCategories(1, 50),
  });

  const { data: ingredients, isPending: loadingIngredients, isError: errorIngredients } = useQuery({
    queryKey: ['admin-ingredients-all'],
    queryFn: () => IngredientAdminService.getAllIngredients(1, 50),
  });

  const { data: customizationGroups, isPending: loadingGroups, isError: errorGroups } = useQuery({
    queryKey: ['customization-groups'],
    queryFn: () => CustomizationAdminService.getAllGroups(),
  });

  const { data: product, isPending: isPendingProduct, isError: isErrorProduct } = useQuery({
    queryKey: ['product-admin', productId],
    queryFn: () => ProductAdminService.getProduct(productId!),
    enabled: isEditMode,
  });

  useEffect(() => {
    if (product && categories && ingredients) {
      setName(product.name);
      setDescription(product.description || '');
      setBasePrice(product.base_price.toString());
      setImageUrl(product.image_url);
      setIsAvailable(product.is_available);

      if (product.category_info_json?.category_id) {
        setSelectedCategoryIds([product.category_info_json.category_id]);
      }

      if (product.customization_details_json) {
        try {
          const details = product.customization_details_json as any;
          const groups: CustomizationGroupWithOptions[] = Object.keys(details)
            .map((k) => details[k])
            .filter(Boolean)
            .map((g: any) => ({
              group: {
                group_id: g.group_id,
                system_name: g.system_name,
                display_name: g.display_name,
                created_at: g.created_at || '',
                updated_at: g.updated_at || '',
              },
              options: (g.options || []).map((o: any) => ({
                option_id: o.option_id,
                group_id: g.group_id,
                name: o.name,
                extra_cost: o.extra_cost ?? 0,
                is_size_option: !!o.is_size_option,
                details: o.details,
                consumed_ingredient_id: o.consumed_ingredient_id,
                quantity_consumed: o.quantity_consumed ?? 0,
                created_at: o.created_at || '',
                updated_at: o.updated_at || '',
              })),
            }));

          setSelectedGroupsWithOptions((prev) => {
            const existingIds = new Set(prev.map((p) => p.group.group_id));
            const merged = [...prev];
            groups.forEach((g) => {
              if (!existingIds.has(g.group.group_id)) merged.push(g);
            });
            return merged;
          });
        } catch {
        }
      }

      if (product.ingredients_json?.ingredients) {
        const parsedIngredients = product.ingredients_json.ingredients.map((ing: any) => ({
          ingredientId: ing.ingredientId,
          ingredientName:
            ingredients?.ingredients.find(
              (i: IngredientResponse) => i.ingredient_id === ing.ingredientId
            )?.name || '',
          quantity: ing.quantity.toString(),
          unit: ing.unit,
        }));
        setSelectedIngredients(parsedIngredients);
      }
    }
  }, [product, categories, ingredients]);

  const toggleCategory = (categoryId: string) => {
    if (selectedCategoryIds.includes(categoryId)) {
      setSelectedCategoryIds(selectedCategoryIds.filter((id) => id !== categoryId));
    } else {
      setSelectedCategoryIds([...selectedCategoryIds, categoryId]);
    }
  };

  const addExistingGroup = async (group: CustomizationGroupResponse) => {
    try {
      const options = await CustomizationAdminService.getGroupOptions(group.group_id);
      setSelectedGroupsWithOptions([
        ...selectedGroupsWithOptions,
        { group, options },
      ]);
      setShowGroupModal(false);
    } catch (error: any) {
      showSnackbar({ message: error.message, type: 'error' });
    }
  };

  const createGroupMutation = useMutation({
    mutationFn: (data: { system_name: string; display_name: string }) =>
      CustomizationAdminService.createGroup(data),
    onSuccess: (newGroup) => {
      queryClient.invalidateQueries({ queryKey: ['customization-groups'] });
      setSelectedGroupsWithOptions([
        ...selectedGroupsWithOptions,
        { group: newGroup, options: [] },
      ]);
      setShowNewGroupModal(false);
      setNewGroupSystemName('');
      setNewGroupDisplayName('');
      showSnackbar({
        message: 'Grupo creado. Ahora agrega opciones.',
        type: 'success',
      });
    },
    onError: (error: any) => {
      showSnackbar({ message: error.message, type: 'error' });
    },
  });

  const createOptionMutation = useMutation({
    mutationFn: ({
      groupId,
      data,
    }: {
      groupId: string;
      data: {
        group_id: string;
        name: string;
        extra_cost: number;
        is_size_option: boolean;
        details?: string;
        consumed_ingredient_id?: string;
        quantity_consumed?: number;
      };
    }) => CustomizationAdminService.createOption(groupId, data),
    onSuccess: (newOption, variables) => {
      setSelectedGroupsWithOptions((prev) =>
        prev.map((item) =>
          item.group.group_id === variables.groupId
            ? { ...item, options: [...item.options, newOption] }
            : item
        )
      );
      showSnackbar({ message: 'Opción agregada exitosamente', type: 'success' });
    },
    onError: (error: any) => {
      showSnackbar({ message: error.message, type: 'error' });
    },
  });

  const handleAddOption = (groupId: string, optionData: {
    name: string;
    extra_cost: number;
    is_size_option: boolean;
    details: string;
    consumed_ingredient_id?: string;
    quantity_consumed?: number;
  }) => {
    createOptionMutation.mutate({
      groupId,
      data: {
        group_id: groupId,
        name: optionData.name,
        extra_cost: optionData.extra_cost,
        is_size_option: optionData.is_size_option,
        details: optionData.details,
        consumed_ingredient_id: optionData.consumed_ingredient_id,
        quantity_consumed: optionData.quantity_consumed,
      },
    });
  };

  const removeGroup = (groupId: string) => {
    setSelectedGroupsWithOptions((prev) =>
      prev.filter((item) => item.group.group_id !== groupId)
    );
  };

  const addIngredient = () => {
    setSelectedIngredients([
      ...selectedIngredients,
      { ingredientId: '', ingredientName: '', quantity: '', unit: '' },
    ]);
  };

  const removeIngredient = (index: number) => {
    setSelectedIngredients(selectedIngredients.filter((_, i) => i !== index));
  };

  const updateIngredient = (
    index: number,
    field: keyof IngredientItem,
    value: string
  ) => {
    const updated = [...selectedIngredients];
    if (field === 'ingredientId') {
      const ingredient = ingredients?.ingredients.find(
        (i: IngredientResponse) => i.ingredient_id === value
      );
      updated[index] = {
        ...updated[index],
        ingredientId: value,
        ingredientName: ingredient?.name || '',
        unit: ingredient?.unit_of_measure || '',
      };
    } else {
      updated[index] = { ...updated[index], [field]: value };
    }
    setSelectedIngredients(updated);
  };

  const handleCreateGroup = () => {
    if (!newGroupSystemName.trim() || !newGroupDisplayName.trim()) {
      Alert.alert('Error', 'Ambos campos son obligatorios');
      return;
    }
    createGroupMutation.mutate({
      system_name: newGroupSystemName.trim(),
      display_name: newGroupDisplayName.trim(),
    });
  };

  const createMutation = useMutation({
    mutationFn: (data: ProductCreateRequest) => ProductAdminService.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      showSnackbar({ message: 'Producto creado correctamente', type: 'success' });
      router.back();
    },
    onError: (error: any) => {
      showSnackbar({ message: error.message || 'Error al crear el producto', type: 'error' });
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data: ProductCreateRequest) =>
      ProductAdminService.updateProduct(productId!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      queryClient.invalidateQueries({ queryKey: ['product-admin', productId] });
      showSnackbar({ message: 'Producto actualizado correctamente', type: 'success' });
      router.back();
    },
    onError: (error: any) => {
      showSnackbar({
        message: error.message || 'Error al actualizar el producto',
        type: 'error',
      });
    },
  });

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'El nombre es obligatorio');
      return;
    }

    const price = parseFloat(basePrice);
    if (isNaN(price) || price <= 0) {
      Alert.alert('Error', 'El precio debe ser mayor a 0');
      return;
    }

    if (!imageUrl) {
      Alert.alert('Error', 'La imagen es obligatoria');
      return;
    }

    if (selectedCategoryIds.length === 0) {
      Alert.alert('Error', 'Debes seleccionar al menos una categoría');
      return;
    }

    const groupsWithoutOptions = selectedGroupsWithOptions.filter(
      (item) => item.options.length === 0
    );
    if (groupsWithoutOptions.length > 0) {
      Alert.alert(
        'Error',
        `El grupo "${groupsWithoutOptions[0].group.system_name}" debe tener al menos una opción. Agrega opciones o elimina el grupo.`
      );
      return;
    }

    const productData: ProductCreateRequest = {
      name: name.trim(),
      description: description.trim() || undefined,
      base_price: price,
      image_url: imageUrl,
      is_available: isAvailable,
      category_ids: selectedCategoryIds,
      customization_group_ids: selectedGroupsWithOptions.map((item) => item.group.group_id),
      ingredients: selectedIngredients
        .filter((ing) => ing.ingredientId && ing.quantity)
        .map((ing) => ({
          ingredient_id: ing.ingredientId,
          quantity_required: parseFloat(ing.quantity),
        })),
    };

    if (isEditMode) {
      updateMutation.mutate(productData);
    } else {
      createMutation.mutate(productData);
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  if (isEditMode && isPendingProduct) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title="Editar Producto"
            backRoute="/(admin)/products"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando producto...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isEditMode && isErrorProduct) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title="Editar Producto"
            backRoute="/(admin)/products"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <Text className="text-brown-600 font-poppinsMedium text-base">
            Error al cargar producto
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (loadingCategories || loadingIngredients || loadingGroups) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title={isEditMode ? 'Editar Producto' : 'Nuevo Producto'}
            backRoute="/(admin)/products"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#5E483C" />
          <Text className="text-brown-600 font-poppinsMedium text-sm mt-2">
            Cargando datos...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (errorCategories || errorIngredients || errorGroups) {
    return (
      <SafeAreaView className="flex-1 bg-cream-100">
        <View className="pt-4">
          <MainPagesHeader
            title={isEditMode ? 'Editar Producto' : 'Nuevo Producto'}
            backRoute="/(admin)/products"
            backReplace={true}
          />
        </View>
        <View className="flex-1 items-center justify-center">
          <Text className="text-brown-600 font-poppinsMedium text-base">
            Error al cargar datos necesarios
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-cream-100">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View className="pt-4">
          <MainPagesHeader
            title={isEditMode ? 'Editar Producto' : 'Nuevo Producto'}
            backRoute="/(admin)/products"
            backReplace={true}
          />
        </View>

        <ScrollView
          className="flex-1 px-6 mt-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        >
          <BasicInfoSection
            name={name}
            setName={setName}
            description={description}
            setDescription={setDescription}
            basePrice={basePrice}
            setBasePrice={setBasePrice}
            imageUrl={imageUrl}
            setImageUrl={setImageUrl}
            isAvailable={isAvailable}
            setIsAvailable={setIsAvailable}
          />

          <CategoriesSection
            categories={categories}
            loadingCategories={loadingCategories}
            selectedCategoryIds={selectedCategoryIds}
            toggleCategory={toggleCategory}
          />

          <CustomizationSection
            selectedGroupsWithOptions={selectedGroupsWithOptions}
            onRemoveGroup={removeGroup}
            onAddOption={handleAddOption}
            onShowGroupModal={() => setShowGroupModal(true)}
          />

          <IngredientsSection
            ingredients={ingredients}
            loadingIngredients={loadingIngredients}
            selectedIngredients={selectedIngredients}
            onAddIngredient={addIngredient}
            onRemoveIngredient={removeIngredient}
            onUpdateIngredient={updateIngredient}
          />

          <MainButton
            testID="btn-submit-producto"
            mainText={
              isSubmitting
                ? isEditMode
                  ? 'Actualizando...'
                  : 'Creando...'
                : isEditMode
                ? 'Actualizar Producto'
                : 'Crear Producto'
            }
            onPress={handleSubmit}
            disabled={isSubmitting}
          />
        </ScrollView>

        <GroupSelectionModal
          visible={showGroupModal}
          onClose={() => setShowGroupModal(false)}
          onSelectGroup={addExistingGroup}
          onCreateNew={() => {
            setShowGroupModal(false);
            setShowNewGroupModal(true);
          }}
          groups={customizationGroups}
          loadingGroups={loadingGroups}
          selectedGroups={selectedGroupsWithOptions}
        />

        <CreateGroupModal
          visible={showNewGroupModal}
          onClose={() => setShowNewGroupModal(false)}
          systemName={newGroupSystemName}
          setSystemName={setNewGroupSystemName}
          displayName={newGroupDisplayName}
          setDisplayName={setNewGroupDisplayName}
          onSubmit={handleCreateGroup}
          isCreating={createGroupMutation.isPending}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

